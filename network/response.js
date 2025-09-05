const success = (req, res, message, status) => {
    res.status(status || 200).send({
        error: false,
        status: status || 200,
        body: message || '',
    });
};

const error = (req, res, message, status) => {
    res.status(status || 500).send({
        error: message || 'Internal Server Error',
        status: status || 500,
        body: false,
    });
};

module.exports = {
    success,
    error,
};
