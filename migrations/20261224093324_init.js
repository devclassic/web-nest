/**
 * @param { import("knex").Knex } db
 * @returns { Promise<void> }
 */
export const up = async db => {
  await db.schema.createTable('users', table => {
    table.increments('id', { primaryKey: true })
    table.string('name')
    table.integer('age')
  })
}

/**
 * @param { import("knex").Knex } db
 * @returns { Promise<void> }
 */
export const down = async db => {
  await db.schema.dropTable('users')
}
