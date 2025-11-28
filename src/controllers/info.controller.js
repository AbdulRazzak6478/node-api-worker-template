const catchAsync = require("../core/catch-async");


const infoController = catchAsync(async (req, res, next) => {

    return res.status(200).json({
        status: true,
        code: 200,
        message: "Info Controller Working Fine",
        response: {
            app: "Node Express Project Template",
            version: "1.0.0",
            description: "A boilerplate template for Node.js Express applications with best practices.",
            author: "ABDUL RAZZAK",
            license: "MIT",
        },
    });

});


module.exports = {
    infoController,
};
