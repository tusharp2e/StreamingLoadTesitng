const express = require("express");
const app = express();
const router = express.Router();
const session = require("express-session");
const bodyParser = require("body-parser");
const cors = require("cors");
const logger = require("./lib/logger.js");
const { Agent, setGlobalDispatcher } = require("undici");
const { runPeriodicRequest } = require("./controllers/apiReqContract.js");
const fs = require("fs");
const path = require("path");

const agent = new Agent({
    connect: {
        rejectUnauthorized: false,
    },
});


setGlobalDispatcher(agent);

app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ extended: true, limit: '50mb' })); 
app.use(express.json());
app.use(cors());
app.use(session({ secret: "Secret_Key" }));
app.use(bodyParser.text());

app.post("/dagRuns", (req, res) => {
    console.log(req.body.conf.event_data);
    const data = req.body.conf.event_data;
    logger.info(JSON.stringify(req.body));
    const filePath = path.join(__dirname, "event_data.log");
    fs.appendFileSync(filePath, data + "\n", "utf8");
    res.send("Received Event!")
});

const txBody = {
    functionSignature: 'function incCounter*()',
    args: [],
    rpcUrl: 'https://rpc-amoy.polygon.technology/',
    contractAddress: '0xb14b874789683B176AF878A08857b924F6422FE2',
    chainId: 80002
};

const time = 60000; 
const port = ;
app.listen(port, () => {
    logger.info(`app running!` + port);
    console.log("app is listening on port " + port);
    runPeriodicRequest(txBody, time);
});
