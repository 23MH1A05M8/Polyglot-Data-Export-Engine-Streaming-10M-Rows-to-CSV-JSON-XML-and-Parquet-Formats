const { create } = require("xmlbuilder2");

function exportToXML(res, data) {

    const root = create({
        records: {
            record: data
        }
    });

    const xmlData = root.end({
        prettyPrint: true
    });

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=records.xml"
    );

    res.setHeader(
        "Content-Type",
        "application/xml"
    );

    res.send(xmlData);
}

module.exports = exportToXML;