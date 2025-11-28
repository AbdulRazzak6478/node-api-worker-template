


const AppErrorMessage = {
    // Auth App Errors Codes
    InvalidAccessToken: "InvalidAccessToken",
    MissingAuthToken: "Missing Auth Token.",


    // User Auth Errors
    
    EmailNotRegistered: "Email Not Registered.",
    InvalidPassword: "Invalid Password.",
    EmailAlreadyRegistered: "Email Already Registered.",
    UserAlreadyExist: "User Already Exist.",
    InvalidEmailFormat: "Invalid Email Format.",
    userRoleNotFound: "User Role Not Found.",
    YouAreNotAuthorized: "You Are Not Authorized.",



    fieldAlreadyRegistered: (field) => (`${field} Already Registered!`),
    validFieldIsRequired: (field) => (`Valid ${field} is required.`),
    InvalidFieldFormat: (field) => (`Invalid ${field} Format.`),
    notAbleToCreateField: (field) => (`Not Able to Create ${field}.`),
    fieldNotFound: (field) => (`${field} Not Found.`),
    fieldNotExist: (field) => (`${field} Not Exist.`),
    fieldAlreadyExist: (field) => (`${field} Already Exist.`),
    fieldIsRequired: (field) => (`${field} is required.`),
    fieldNotAuthorized: (field) => (`${field} Not Authorized`),
    UnAuthorizedField: (field) => (`UnAuthorized ${field}`),
    DataNotFound: (field) => (`${field} Data Not Found`),
    InvalidField: (field) => (`Invalid ${field}`),
    InvalidFieldValue: (field) => (`Invalid ${field} Value`),
    InvalidField1MustBeValidField2: (field1, field2) => (`Invalid Date Range fromDate: ${field1} cannot be greater than toDate: ${field2}.`),
    randomErrors: (field) => (`${field}`),


    // Database-related dynamic errors
    DatabaseConnectionFailed: (dbName) => (`Failed to connect to database: ${dbName}.`),
    QueryExecutionError: (query) => (`Error executing query: ${query}.`),
    RecordNotFound: (recordType, identifier) => (`${recordType} with identifier ${identifier} not found.`),

    // API-related dynamic errors
    RateLimitExceeded: (service, limit) => (`Rate limit of ${limit} exceeded for ${service}.`),
    ServiceUnavailable: (service) => (`${service} is currently unavailable. Please try again later.`),


    // Date-related dynamic errors
    InvalidDateFormat: (field, expectedFormat) => (`Invalid ${field} format. Expected ${expectedFormat}.`),
    DateRequired: (field) => (`${field} is required.`),
    StartDateAfterEndDate: (startField, endField) => (`${startField} cannot be after ${endField}.`),
    DateRangeExceeds: (maxDays) => (`Date range cannot exceed ${maxDays} days.`),
    DateOutOfRange: (field, min, max) => (`${field} must be between ${min} and ${max}.`),
    DateBeforeMinimum: (field, min) => (`${field} must be on or after ${min}.`),
    DateAfterMaximum: (field, max) => (`${field} must be on or before ${max}.`),
    DateMustBePast: (field) => (`${field} must be a past date.`),
    DateMustBeFuture: (field) => (`${field} must be a future date.`),
    InvalidDateValue: (field, value) => (`Invalid ${field} value: ${value}.`),

    // General validation dynamic errors
    ValidationFailed: (field, rule) => (`${field} failed validation: ${rule}.`),
    RequiredWhen: (field, otherField) => (`${field} is required when ${otherField} is present.`),
    MustBeInteger: (field) => (`${field} must be an integer.`),
    MustBePositive: (field) => (`${field} must be a positive number.`),
    MinLength: (field, min) => (`${field} must be at least ${min} characters.`),
    MaxLength: (field, max) => (`${field} must not exceed ${max} characters.`),
    InvalidEnumValue: (field, allowed) => (`${field} must be one of: ${Array.isArray(allowed) ? allowed.join(', ') : allowed}.`),
};

module.exports = AppErrorMessage;