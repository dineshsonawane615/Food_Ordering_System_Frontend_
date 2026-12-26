import React, { useState } from "react";
import Grid from "@mui/material/Grid";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import Divider from "@mui/material/Divider";
import { FormControl, Typography, RadioGroup, FormControlLabel, Radio } from "@mui/material";


const categories= [
    "pizza",
    "biryani",
    "burger",
    "chiken",
    "rice"
]

const foodTypes = [
    {label:"All" , value:"all"},
    {label:"Vegetarian only", value:"vegetarian"},
    {label:"Non-Vegetarian", value:"non-vegetarian"},
    {label:"Seasonal", value:"seasonal"}
]

const RestaurantDetails = () => {
        const [foodType, setFoodType]=useState("all");
        const handleFilter=(e)=>{
            console.log(e.target.value,e.target.name)
        }
    return (
        <div className="px-5 lg:px-20">

            <section>

                <h3 className="text-gray-500 py-2 mt-10">
                    Home/india/indian fast food/3
                </h3>

                <div>

                    <Grid container spacing={2}>

                        <Grid size={12}>
                            <img
                                className="w-full h-[40vh] object-cover"
                                src="http://res.cloudinary.com/dcpesbd8q/image/upload/v1707802815/ux3xq93xzfbqhtudigv2.jpg"
                                alt=""
                            />
                        </Grid>

                        <Grid size={{ xs: 12, lg: 6 }}>
                            <img
                                className="w-full h-[40vh] object-cover"
                                src="http://res.cloudinary.com/dcpesbd8q/image/upload/v1707802819/cpfxroggttxg6tedfskd.jpg"
                                alt=""
                            />
                        </Grid>

                        <Grid size={{ xs: 12, lg: 6 }}>
                            <img
                                className="w-full h-[40vh] object-cover"
                                src="http://res.cloudinary.com/dcpesbd8q/image/upload/v1707802825/dtwyuhxuawmg3qzffv84.jpg"
                                alt=""
                            />
                        </Grid>

                    </Grid>

                </div>

                <div className="pt-3 pb-5">
                    <h1 className="text-4xl font-semibold">Indian Fast Food</h1>
                    <h1 className="text-gray-500">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique deserunt,
                        enim tempora laboriosam quod quae. Eius ratione \similique quidem facilis natus,
                        temporibus tenetur a cum ipsam, tempore nobis deserunt? Consectetur.
                    </h1>
                    <div className="space-y-3 mt-3">
                        <p className="text-gray-500 flex items-center gap-3">
                            <LocationOnIcon />
                            <span>
                                Mumbai, Maharashtra
                            </span>
                        </p>
                        <p className="text-gray-500 flex items-center gap-3">
                            <CalendarTodayIcon />
                            <span>
                                Mon-Sun: 9:00 AM - 9:00 PM (Today)
                            </span>
                        </p>
                    </div>
                </div>
            </section>
            <Divider />

            <section className="pt-[2rem] lg:flex relation">

                <div className="space-y-10 lg:w-[20%] filter">
                    
                    <div className="space-y-5 lg:sticky top-28">
                        <div>
                            <p>
                                <Typography variant="h5" sx={{paddingBottom:"1rem"}}>
                                    Food Type
                                </Typography>

                                <FormControl className="py=10 space-y-5" component=
                                {"fieldset"}>
                                    <RadioGroup onChange={handleFilter} name="food_type" value={foodType}>
                                        {foodTypes.map((item)=>
                                        <FormControlLabel 
                                        key={item.value}
                                        value={item.value} 
                                        control={<Radio/>} 
                                        label={item.label}
                                        />)}
                                    </RadioGroup>
                                </FormControl>
                            </p>
                        </div>

                    </div>
                </div>

                <div className="space-y-5 lg:w-[80%] lg:pl-10">Menu</div>

            </section>

        </div>
    );
};

export default RestaurantDetails;