import client from 'knex-node-sqlite'

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
export default {
  database: {
    client,
    connection: {
      filename: 'data/data.db',
    },
  },
}
