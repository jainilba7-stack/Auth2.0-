class ApiError extends Error {
    constructor(
        statuscode,
        errors = [],
        message = "something went wrong",

    ) {
        super(message)
        this.statuscode = statuscode
        this.errors = errors
        this.message = message
        this.data = null
        this.success = false
    }
}
export { ApiError }