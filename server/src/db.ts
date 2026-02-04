import dotenv from 'dotenv';
import { Pool, PoolClient, Client } from 'pg';

dotenv.config();



// Create a singleton pool instance
let pool: Pool | null = null;

export const getPool = (): Pool => {
    if (!pool) {
        pool = new Pool({
            connectionString: process.env.DATABASE_URL,
            max: 20, // Maximum number of clients in the pool
            idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
            connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection cannot be established
            maxUses: 7500, // Close (and replace) a connection after it has been used 7500 times
        });

        // Handle pool errors
        pool.on('error', (err) => {
            console.error('Unexpected error on idle client', err);
            process.exit(-1);
        });

        // Graceful shutdown
        process.on('SIGTERM', async () => {
            await pool?.end();
        });
    }

    return pool;
};

// Get a client from the pool
export const getDbClient = async (): Promise<PoolClient> => {
    const pool = getPool();
    return await pool.connect();
};

// Execute a query with automatic client release
export const query = async (text: string, params?: any[]) => {
    const pool = getPool();
    return await pool.query(text, params);
};
