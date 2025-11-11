import express from "express";


const  homeController = (req, res) => {
    return res.render("home.ejs");
}


module.exports = {homeController};