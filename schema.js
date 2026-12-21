//Joi is schema validation tool used for server side validation

const Joi=require("joi");

const listingSchema=Joi.object(
    {
        listing:Joi.object({
            title:Joi.string().required(),
            description:Joi.string().required(),
            country:Joi.string().required(),
            location:Joi.string().required(),
            price:Joi.number().required().min(0),
            image:{
            url:Joi.string().allow("",null)
            }
        }).required()
    }
)

const reviewSchema=Joi.object({
    review:Joi.object({
        comment:Joi.string().required(),
        rating:Joi.string().required().min(1).max(5)
    }).required()
})

module.exports={listingSchema,reviewSchema};
