const fastCsv = require("fast-csv");

const zlib = require("zlib");

function exportToCSV(res, stream) {

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=records.csv.gz"
    );

    res.setHeader(
        "Content-Type",
        "application/gzip"
    );

    const gzip = zlib.createGzip();

    const csvStream = fastCsv.format({
        headers: true
    });

    csvStream.pipe(gzip).pipe(res);

    stream.on("data", (row) => {

        csvStream.write(row);

    });

    stream.on("end", () => {

        csvStream.end();

    });

}

module.exports = exportToCSV;