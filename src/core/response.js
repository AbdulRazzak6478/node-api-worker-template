const _ = require('lodash');

const failed_response = (status,code, message, response) => {
    if (!_.isInteger(code)) {
        return console.error("Code is empty");
    }
    if (_.isEmpty(message)) {
        return console.error("message is empty");
    }
    if (!_.isObject(response)) {
        return console.error("response is not object");
    }
    if (!_.isBoolean(status)) {
        return console.error("status is empty");
    }

    const resp = {
        status: status,
        code: code,

        message: message,
        response: response || {},
    };
    return resp;
};
const success_response = (status,code, message, response) => {
    if (!_.isInteger(code)) {
        return console.error("Code is empty");
    }
    if (_.isEmpty(message)) {
        return console.error("message is empty");
    }

    if (!_.isObject(response)) {
        return console.error("response is not object");
    }
    if (!_.isBoolean(status)) {
        return console.error("status is empty");
    }

    const resp = {
        status: status,
        code: code,
        message: message,
        response: response,
    };
    return resp;
};

module.exports = {
    success_response,
    failed_response,
};
