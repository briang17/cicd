import { app } from "./app.js";
import env from "./config/env.js";

app.listen(env.APP_PORT, () => {
    console.log(`App listening on ${env.APP_PORT}`);
});
