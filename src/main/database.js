import { app, ipcMain, dialog } from 'electron'
import { join } from 'path'
import Database from 'better-sqlite3'
import { writeFileSync } from 'fs'

let db

export function initDatabase() {
  const dbPath = join(app.getPath('userData'), 'alyca.db')
  db = new Database(dbPath)
  db.pragma('journal_mode = WAL')
  db.pragma('foreign_keys = ON')

  db.exec(`
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      precio REAL NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      categoria TEXT DEFAULT 'General',
      created_at TEXT DEFAULT (datetime('now','localtime')),
      updated_at TEXT DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS ventas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fecha TEXT DEFAULT (datetime('now','localtime')),
      total REAL NOT NULL,
      recibido REAL NOT NULL,
      cambio REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS detalle_venta (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      venta_id INTEGER NOT NULL,
      producto_id INTEGER NOT NULL,
      cantidad INTEGER NOT NULL,
      precio_unitario REAL NOT NULL,
      FOREIGN KEY (venta_id) REFERENCES ventas(id),
      FOREIGN KEY (producto_id) REFERENCES productos(id)
    );
  `)

  try {
    db.exec(`ALTER TABLE productos ADD COLUMN descripcion TEXT DEFAULT ''`)
  } catch (e) {
    // Column might already exist, ignore
  }
}

// ─── Products ────────────────────────────────────────────────────────

function getAllProducts() {
  return db.prepare('SELECT * FROM productos ORDER BY nombre ASC').all()
}

function searchProducts(query) {
  return db
    .prepare('SELECT * FROM productos WHERE nombre LIKE ? ORDER BY nombre ASC')
    .all(`%${query}%`)
}

function createProduct({ nombre, precio, stock, categoria, descripcion }) {
  const stmt = db.prepare(
    'INSERT INTO productos (nombre, precio, stock, categoria, descripcion) VALUES (?, ?, ?, ?, ?)'
  )
  const result = stmt.run(nombre, precio, stock, categoria || 'General', descripcion || '')
  return { id: result.lastInsertRowid, nombre, precio, stock, categoria: categoria || 'General', descripcion: descripcion || '' }
}

function updateProduct({ id, nombre, precio, stock, categoria, descripcion }) {
  db.prepare(
    `UPDATE productos SET nombre = ?, precio = ?, stock = ?, categoria = ?, descripcion = ?, updated_at = datetime('now','localtime') WHERE id = ?`
  ).run(nombre, precio, stock, categoria || 'General', descripcion || '', id)
  return { id, nombre, precio, stock, categoria: categoria || 'General', descripcion: descripcion || '' }
}

function deleteProduct(id) {
  db.prepare('DELETE FROM productos WHERE id = ?').run(id)
  return { success: true }
}

// ─── Sales ───────────────────────────────────────────────────────────

function createSale({ total, recibido, cambio, items }) {
  const insertSale = db.prepare(
    'INSERT INTO ventas (total, recibido, cambio) VALUES (?, ?, ?)'
  )
  const insertDetail = db.prepare(
    'INSERT INTO detalle_venta (venta_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)'
  )
  const updateStock = db.prepare(
    'UPDATE productos SET stock = stock - ? WHERE id = ? AND stock >= ?'
  )

  const transaction = db.transaction(() => {
    const saleResult = insertSale.run(total, recibido, cambio)
    const ventaId = saleResult.lastInsertRowid

    for (const item of items) {
      insertDetail.run(ventaId, item.producto_id, item.cantidad, item.precio_unitario)
      const stockResult = updateStock.run(item.cantidad, item.producto_id, item.cantidad)
      if (stockResult.changes === 0) {
        throw new Error(`Stock insuficiente para producto ID ${item.producto_id}`)
      }
    }

    return { id: ventaId, success: true }
  })

  return transaction()
}

function getSalesByRange(startDate, endDate) {
  return db
    .prepare(
      `SELECT v.*, 
        json_group_array(json_object(
          'producto_id', dv.producto_id,
          'nombre', p.nombre,
          'cantidad', dv.cantidad,
          'precio_unitario', dv.precio_unitario
        )) as items
       FROM ventas v
       LEFT JOIN detalle_venta dv ON v.id = dv.venta_id
       LEFT JOIN productos p ON dv.producto_id = p.id
       WHERE v.fecha BETWEEN ? AND ?
       GROUP BY v.id
       ORDER BY v.fecha DESC`
    )
    .all(startDate, endDate)
    .map((row) => ({
      ...row,
      items: JSON.parse(row.items)
    }))
}

// ─── Reports ─────────────────────────────────────────────────────────

function getReportSummary(startDate, endDate, category, productId) {
  let query = `
    SELECT 
      COALESCE(SUM(dv.cantidad * dv.precio_unitario), 0) as totalVendido,
      COUNT(DISTINCT v.id) as numVentas,
      COALESCE(SUM(dv.cantidad * dv.precio_unitario) / NULLIF(COUNT(DISTINCT v.id), 0), 0) as ticketPromedio
    FROM ventas v
    JOIN detalle_venta dv ON v.id = dv.venta_id
    JOIN productos p ON dv.producto_id = p.id
    WHERE v.fecha BETWEEN ? AND ?
  `
  const params = [startDate, endDate]

  if (category && category !== 'Todas') {
    query += ` AND p.categoria = ?`
    params.push(category)
  }
  if (productId && productId !== 'Todos') {
    query += ` AND p.id = ?`
    params.push(productId)
  }

  return db.prepare(query).get(...params)
}

function getTopProducts(startDate, endDate, limit = 10, category, productId) {
  let query = `
    SELECT 
      p.id, p.nombre, p.categoria,
      SUM(dv.cantidad) as totalVendido,
      SUM(dv.cantidad * dv.precio_unitario) as totalIngresos
    FROM detalle_venta dv
    JOIN ventas v ON dv.venta_id = v.id
    JOIN productos p ON dv.producto_id = p.id
    WHERE v.fecha BETWEEN ? AND ?
  `
  const params = [startDate, endDate]

  if (category && category !== 'Todas') {
    query += ` AND p.categoria = ?`
    params.push(category)
  }
  if (productId && productId !== 'Todos') {
    query += ` AND p.id = ?`
    params.push(productId)
  }

  query += `
    GROUP BY p.id
    ORDER BY totalVendido DESC
    LIMIT ?
  `
  params.push(limit)

  return db.prepare(query).all(...params)
}

function getSalesChartData(startDate, endDate, groupBy, category, productId) {
  let dateFormat
  switch (groupBy) {
    case 'hour':
      dateFormat = '%H:00'
      break
    case 'day':
      dateFormat = '%Y-%m-%d'
      break
    case 'week':
      dateFormat = '%Y-W%W'
      break
    case 'month':
      dateFormat = '%Y-%m'
      break
    case 'year':
      dateFormat = '%Y'
      break
    default:
      dateFormat = '%Y-%m-%d'
  }

  let query = `
    SELECT 
      strftime('${dateFormat}', v.fecha) as periodo,
      SUM(dv.cantidad * dv.precio_unitario) as totalVendido,
      COUNT(DISTINCT v.id) as numVentas
    FROM ventas v
    JOIN detalle_venta dv ON v.id = dv.venta_id
    JOIN productos p ON dv.producto_id = p.id
    WHERE v.fecha BETWEEN ? AND ?
  `
  const params = [startDate, endDate]

  if (category && category !== 'Todas') {
    query += ` AND p.categoria = ?`
    params.push(category)
  }
  if (productId && productId !== 'Todos') {
    query += ` AND p.id = ?`
    params.push(productId)
  }

  query += `
    GROUP BY periodo
    ORDER BY periodo ASC
  `

  return db.prepare(query).all(...params)
}

// ─── CSV Export ───────────────────────────────────────────────────────

function exportReportCSV(startDate, endDate, category, productId) {
  let query = `
    SELECT v.id, v.fecha, v.total, v.recibido, v.cambio,
      p.nombre as producto, p.categoria, dv.cantidad, dv.precio_unitario
    FROM ventas v
    JOIN detalle_venta dv ON v.id = dv.venta_id
    JOIN productos p ON dv.producto_id = p.id
    WHERE v.fecha BETWEEN ? AND ?
  `
  const params = [startDate, endDate]

  if (category && category !== 'Todas') {
    query += ` AND p.categoria = ?`
    params.push(category)
  }
  if (productId && productId !== 'Todos') {
    query += ` AND p.id = ?`
    params.push(productId)
  }

  query += ` ORDER BY v.fecha DESC`

  const sales = db.prepare(query).all(...params)

  if (sales.length === 0) return { success: false, message: 'No hay datos para exportar' }

  const headers = 'ID Venta,Fecha,Total,Recibido,Cambio,Producto,Cantidad,Precio Unitario\n'
  const rows = sales
    .map(
      (s) =>
        `${s.id},"${s.fecha}",${s.total},${s.recibido},${s.cambio},"${s.producto}",${s.cantidad},${s.precio_unitario}`
    )
    .join('\n')

  const csv = headers + rows

  const result = dialog.showSaveDialogSync({
    title: 'Exportar Reporte CSV',
    defaultPath: `reporte_${startDate}_${endDate}.csv`,
    filters: [{ name: 'CSV Files', extensions: ['csv'] }]
  })

  if (result) {
    writeFileSync(result, '\uFEFF' + csv, 'utf-8')
    return { success: true, path: result }
  }

  return { success: false, message: 'Exportación cancelada' }
}

// ─── Register IPC Handlers ───────────────────────────────────────────

export function registerIpcHandlers() {
  // Products
  ipcMain.handle('db:products:getAll', () => getAllProducts())
  ipcMain.handle('db:products:search', (_e, query) => searchProducts(query))
  ipcMain.handle('db:products:create', (_e, data) => createProduct(data))
  ipcMain.handle('db:products:update', (_e, data) => updateProduct(data))
  ipcMain.handle('db:products:delete', (_e, id) => deleteProduct(id))

  // Sales
  ipcMain.handle('db:sales:create', (_e, data) => createSale(data))
  ipcMain.handle('db:sales:getByRange', (_e, start, end) => getSalesByRange(start, end))

  // Reports
  ipcMain.handle('db:reports:summary', (_e, start, end, cat, pid) => getReportSummary(start, end, cat, pid))
  ipcMain.handle('db:reports:topProducts', (_e, start, end, limit, cat, pid) =>
    getTopProducts(start, end, limit, cat, pid)
  )
  ipcMain.handle('db:reports:chartData', (_e, start, end, groupBy, cat, pid) =>
    getSalesChartData(start, end, groupBy, cat, pid)
  )
  ipcMain.handle('db:reports:exportCSV', (_e, start, end, cat, pid) => exportReportCSV(start, end, cat, pid))
}
