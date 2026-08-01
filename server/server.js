import { env } from "./src/env.js";
import app from "./src/app.js";

app.listen(env.PORT, () => {
    console.log(`🚀 Server running on port ${env.PORT}`);
});