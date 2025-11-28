$(document).ready(function () {
    //hide,remove and toggle methods
    $("#hidebtn").click(function () {
        $(".box").hide();
        $(".box").hide("slow");
        $(".box").hide(1000);
        $(".box").hide(1000, function () {
            console.log("it is hide")
        });
    })
    $("#showbtn").click(function () {
        $(".box").show();
        $(".box").show("fast");
        $(".box").show(1000, function () {
            console.log("it is show")
        });
    })
    $("#toggbtn").click(function () {
        $(".box").toggle();
    })
    // method chaning
    $("#test").click(function () {
        $(".box").css("background", "red").append("<h2>this is append heading</h2>").prepend("<h2>this is prepend heading</h2>");
        $(".box").css("background", "red").hide(900).show(1000);
    })
    // ancestors methods
    // $(".child-c").parent().css("background", "red");// for direct parent
    // $(".inner").parent().css("background", "red");
    // $(".child-c").parents().css("background", "red");// for all parents until html
    // $(".child-c").parents(".outer").css("background", "red");// for specific parent
    // $(".child-c").parentsUntil(".main-outer").css("background", "red");// for all parentsin between selected and specific parent not include selctor and specific parent
    // $(".child-c").offsetParent().css("background", "red");// for position relative parent
    // $(".child-c").closest("div").css("background", "red");// select closest parent pass as parameter

    //descendants methods
    // $(".child-head").children().css("background", "red");// for target all children
    // $(".main-outer").children().css("background", "red");
    // $(".child-head").children(".child-c").css("background", "red"); // for specific child
    // $(".outer").find(".child-c").css("background", "red"); //for find child in all levels
    // $(".outer").find("h2").css("background", "red");

    //siblings methods
    // $(".child-c").siblings().css("background", "red");// for all siblings
    // $(".child-c").siblings().css("background", "red");
    // $(".child-c").siblings(".child-d").css("background", "red");// for specific siblling
    // // $(".child-c").next().css("background", "red");// for next siblling
    // $(".child-c").nextAll().css("background", "red");// for all next siblling
    // $(".child-c").nextUntil(".child-e").css("background", "red");// for all next siblings untill reach specific sibling
    // $(".child-c").prev().css("background", "red");// for previous siblling
    // $(".child-c").prevAll().css("background", "red");// for allprevious siblling
    // $(".child-e").prevUntil(".child-c").css("background", "red");// for all previous  siblings untill reach specific sibling

    // filtering methods
    // $("p").first().css("background", "red");// for first element in page
    // $(".first-p p").first().css("background", "red");// for first element in specific div
    // $("p").last().css("background", "red");// for last element in page
    // $("ul li").last().css("background", "red");// for last element in specific div
    // $("ul li").eq(2).css("background", "red");// for specific element in specific div start from 0
    // $("p").eq(2).css("background", "red");
    // $("p").eq(-1).css("background", "red");// -1 for last element
    // $("p").filter(".para").css("background", "red");// for filter specific element
    // $("p").not(".para").css("background", "red");// for filter all non-specific element
    //slice for select specific piece of elements start from 0 and last not include
    // $("ul li").slice(2).css("background", "red");// select from 2 to end 
    // $("ul li").slice(2, 4).css("background", "red");// select from 2 to 4

    // each method is used to select each element and perform action
    $("ul li").each(function () {     // will display all list items
        console.log($(this).text());
    })
    $("ul li").each(function () {     // set value of  all list items
        $(this).text("this is list element");
    })
})