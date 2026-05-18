const parquet = require("parquetjs");
const fs = require("fs");
const path = require("path");

async function exportToParquet(res, data) {

    const schema = new parquet.ParquetSchema({

        id: { type: "INT64" },

        created_at: { type: "UTF8" },

        name: { type: "UTF8" },

        value: { type: "DOUBLE" },

        metadata: { type: "UTF8" }

    });

    const filePath = path.join(__dirname, "records.parquet");

    const writer = await parquet.ParquetWriter.openFile(
        schema,
        filePath
    );

    for (const row of data) {

        await writer.appendRow({

            id: row.id,

            created_at: row.created_at.toString(),

            name: row.name,

            value: Number(row.value),

            metadata: JSON.stringify(row.metadata)

        });

    }

    await writer.close();

    res.download(filePath);

}

module.exports = exportToParquet;