const client = require('../config/sanityConfig')

// @desc Create Service
// @route POST /api/services
const createService = async (req, res, next) => {
  try {
    const result = await client.create(req.body)
    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}

module.exports = { createService }