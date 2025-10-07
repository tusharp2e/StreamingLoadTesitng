require("dotenv").config();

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

app.post("/amoy/dagRuns", (req, res) => {
    console.log(req.body.conf.event_data);
    const data = req.body.conf.event_data;
    logger.info(JSON.stringify(req.body));
    const filePath = path.join(__dirname, "event_data_amoy.log");
    fs.appendFileSync(filePath, data + "\n", "utf8");
    res.send("Received Event!")
});

app.post("/ethSepolia/dagRuns", (req, res) => {
    console.log(req.body.conf.event_data);
    const data = req.body.conf.event_data;
    logger.info(JSON.stringify(req.body));
    const filePath = path.join(__dirname, "event_data_ethSepolia.log");
    fs.appendFileSync(filePath, data + "\n", "utf8");
    res.send("Received Event!")
});

app.post("/arbitrumSepolia/dagRuns", (req, res) => {
    console.log(req.body.conf.event_data);
    const data = req.body.conf.event_data;
    logger.info(JSON.stringify(req.body));
    const filePath = path.join(__dirname, "event_data_arbitrumSepolia.log");
    fs.appendFileSync(filePath, data + "\n", "utf8");
    res.send("Received Event!")
});

app.post("/opSepolia/dagRuns", (req, res) => {
    console.log(req.body.conf.event_data);
    const data = req.body.conf.event_data;
    logger.info(JSON.stringify(req.body));
    const filePath = path.join(__dirname, "event_data_opSepolia.log");
    fs.appendFileSync(filePath, data + "\n", "utf8");
    res.send("Received Event!")
});

const txBodyAmoy = {
    functionSignature: 'function incCounter1()',
    args: [],
    rpcUrl: 'https://rpc-amoy.polygon.technology/',
    contractAddress: '0xb14b874789683B176AF878A08857b924F6422FE2',
    chainId: 80002
};

const txBodyEthSepolia = {
    functionSignature: 'function incCounter1()',
    args: [],
    rpcUrl: 'https://rpc-amoy.polygon.technology/',
    contractAddress: '0xc40d0CC7Ef552b124fE5B32627Fede2A450c3e39',
    chainId: 11155111
};

const txBodyArbitrumSepolia = {
    functionSignature: 'function incCounter1()',
    args: [],
    rpcUrl: 'https://rpc-amoy.polygon.technology/',
    contractAddress: '0xecB1a08416235216df428ea9d973aC8627Dd70ac',
    chainId: 421614
};

const txBodyOpSepolia = {
    functionSignature: 'function incCounter1()',
    args: [],
    rpcUrl: 'https://rpc-amoy.polygon.technology/',
    contractAddress: '0xBb2F6a44C3a555CE6C651f800170Ef952E418e05',
    chainId: 11155420
};

const time = 4000; // 2 seconds

const port = 6001;
app.listen(port, () => {
    logger.info(`app running!` + port);
    console.log("app is listening on port " + port);
    // runPeriodicRequest('amoy', txBodyAmoy, time);
    // runPeriodicRequest('opSepolia', txBodyOpSepolia, time);
    // runPeriodicRequest('arbitrumSepolia', txBodyArbitrumSepolia, time);
    // runPeriodicRequest('ethSepolia', txBodyEthSepolia, time);
});
