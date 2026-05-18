const express = require("express");

const router = express.Router();

const db = require("../db");

const exportToCSV = require("../writers/csvWriter");
const exportToJSON = require("../writers/jsonWriter");
const exportToXML = require("../writers/xmlWriter");
const exportToParquet = require("../writers/parquetWriter");

router.get("/", (req, res) => {

    const query = "SELECT * FROM records";

    db.query(query, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                error: "Database query failed"
            });

        }

        res.json(results);

    });

});

router.get("/csv", (req, res) => {

    const query = "SELECT * FROM records";

    db.query(query, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                error: "CSV export failed"
            });

        }

        exportToCSV(res, results);

    });

});

router.get("/json", (req, res) => {

    const query = "SELECT * FROM records";

    db.query(query, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                error: "JSON export failed"
            });

        }

        exportToJSON(res, results);

    });

});



router.get("/xml", (req, res) => {

    const query = "SELECT * FROM records";

    db.query(query, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                error: "XML export failed"
            });

        }

        exportToXML(res, results);

    });

});


router.get("/parquet", async (req, res) => {

    const query = "SELECT * FROM records";

    db.query(query, async (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                error: "Parquet export failed"
            });

        }

        await exportToParquet(res, results);

    });

});



router.get("/:format", async (req, res) => {

    const { format } = req.params;

    try {

        if (format === "csv") {

            const query = db.query(
                "SELECT * FROM records"
            );

            const stream = query.stream();

            exportToCSV(res, stream);

        } else {

            const query = "SELECT * FROM records";

            db.query(query, async (err, results) => {

                if (err) {

                    console.log(err);

                    return res.status(500).json({
                        error: "Database query failed"
                    });

                }

                if (format === "json") {

                    exportToJSON(res, results);

                } else if (format === "xml") {

                    exportToXML(res, results);

                } else if (format === "parquet") {

                    await exportToParquet(res, results);

                } else {

                    return res.status(400).json({
                        error: "Unsupported format"
                    });

                }

            });

        }

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Export failed"
        });

    }

});


router.get("/benchmark/results", async (req, res) => {

    const startTime = Date.now();

    const query = "SELECT * FROM records";

    db.query(query, (err, results) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                error: "Benchmark failed"
            });

        }

        const endTime = Date.now();

        const duration = (
            (endTime - startTime) / 1000
        ).toFixed(2);

        const memoryUsage = (
            process.memoryUsage().heapUsed / 1024 / 1024
        ).toFixed(2);

        res.json({

            datasetRowCount: results.length,

            benchmark: {

                durationSeconds: duration,

                memoryUsageMB: memoryUsage

            }

        });

    });

});
module.exports = router;