function exportToJSON(res, data) {

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=records.json"
    );

    res.setHeader(
        "Content-Type",
        "application/json"
    );

    res.json(data);
}

module.exports = exportToJSON;