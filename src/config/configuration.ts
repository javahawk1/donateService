export default () => ({
    database: {
        host: process.env.DB_HOST ?? 'localhost',
        port: parseInt(process.env.DB_PORT ?? '5432', 10),
        username: process.env.DB_USERNAME ?? 'postgres',
        password: process.env.DB_PASSWORD ?? '',
        database: process.env.DB_DATABASE ?? 'nest_example',
        synchronize: process.env.DB_SYNCHRONIZE === 'true',
        logging: process.env.DB_LOGGING === 'true',
    },
    app: {
        port: parseInt(process.env.PORT ?? '3000', 10),
        env: process.env.NODE_ENV ?? 'development',
    },
});