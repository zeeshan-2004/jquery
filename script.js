
$(document).ready(function () {
    // window events
    $(window).scroll(function () {
        console.log("you are scrolling");
    })
    $(".box").scroll(function () {
        console.log("you are scrolling");
    })
    $(window).resize(function () {
        console.log("you are resizing");
    })
    //on method event
    $(".box").on("click", function () {   //for single event
        $(this).css("background", "red");

    })
    $(".box").on("mouseover mouseleave", function () { // for multiple events use same method
        $(this).toggleClass("rear");

    })
    $(".box").on({ // for real case of on method
        "click": function () {
            $(this).css("background", "red");
        },
        "mouseleave": function () {
            $(this).css("background", "blue");
        },
        "mouseover": function () {
            $(this).css("background", "pink");
        },

    })
    $("#remon").click(function () {
        $(".box").off("click mouseleave  mouseover");
    })
    //GET methods
    let a = $(".box").html();
    console.log(a);
    let b = $(".box p").html();
    console.log(b);
    let c = $(".box").text();
    console.log(c);
    let d = $(".box").attr("style");
    console.log(d);

    //SET methods
    $("#clickbtn").click(function () {
        $(".box h1").text("this is box");
        $(".box p").text("this is paragraph");
        $(".box p").html("<h2>this is sub heading</h2>");
        $(".box p").html("<h2>this is sub heading</h2>");
        $(".box h1").attr("class", "red");
    })
    //class methods
    $("#addbtn").click(function () {
        $(".box h1").addClass("back");
        $(".box p").addClass("back front");
        $(".firsthead,.box p").addClass("back front");
        $(".firsthead,.box p").reomve("back front");
    })
    $("#rembtn").click(function () {
        $(".firsthead,.box p").removeClass("back front");
    })
    $("#toggbtn").click(function () {
        $(".firsthead,.box p").toggleClass("back front");
    })
    //css method
    $("#addcss").click(function () {
        $(".box").css("background", "red"); //for single style
        $(".box").css({ "background": "red", "border": "2px solid blue" }); // for multiple style
    })
    //append and prepend method
    $("#appen").click(function () {
        $(".box").append("<h2>this is append heading</h2>");
        $("ol").append("<li>fourth</li>");
    })
    $("#prepend").click(function () {
        $(".box").prepend("<h2>this is prepend heading</h2>")
        $("ol").prepend("<li>new first</li>");
    })
    //appendTo and prependTo method
    $("#appendto").click(function () {
        $("<h2>this is append heading</h2>").appendTo(".box");
        $("<li>fourth</li>").appendTo("ol");
    })
    $("#prependto").click(function () {
        $("<h2>this is prepend heading</h2>").prependTo(".box");
        $("<li>new first</li>").prependTo("ol");
    })
    //before and after method
    $("#befbtn").click(function () {
        $(".box").before("<h2>this is before heading</h2>");
    })
    $("#aftbtn").click(function () {
        $(".box").after("<h2>this is after heading</h2>");
    })
    //empty and remove btn
    $("#empbtn").click(function () {
        $(".box").empty();
    })
    $("#removebtn").click(function () {
        $(".box").remove();
    })
    //clone method
    $("#clonebtn").click(function () {
        $(".box h1").clone().prependTo(".box2");
        $(".box p").clone().appendTo(".box2");
    })
})