import { str, envsafe, port } from "envsafe";

const env = envsafe({
    NODE_ENV: str({
        devDefault: "dev",
        choices: ["dev", "test", "prod"],
    }),
    APP_PORT: port({
        devDefault: 3000,
        desc: "The port the server/app listens to.",
        example: 80,
    }),
    POSTGRES_HOST: str({
        devDefault: "postgres",
        desc: "Posgresql DB container url. Docker internal network",
        example: "postgres",
    }),
    POSTGRES_PORT: port({
        devDefault: 5432,
        desc: "The port postgresql in container listens to.",
        example: 5432,
    }),
    POSTGRES_DB_NAME: str({
        devDefault: "autoflow",
        example: "db",
    }),
    POSTGRES_DB_USER: str({
        devDefault: "aut0us3r",
    }),
    POSTGRES_DB_PASSWORD: str({
        devDefault: "4ut0fl0w!",
    }),
});
export default env;
