// event methods and attributes
$(document).ready(function () {

    $("#box").on("click dblclick mouseover mouseout", function (event) {
        // event.type is used to get event type
        $(".test").html("event:" + event.type);
    })
    //event.which Returns which keyboard key or mouse button was pressed for the event
    $("#box").on("mouseover mouseout mousedown", function (event) {
        $(".test").html(event.type + ":" + event.which);
    })
    $("#input").on("keydown", function (event) {
        $(".test").html(event.type + ":" + event.which);
    })
    // event.target:Returns which DOM element triggered the event

    $("#box1").on("click", function (event) {
        $(".test").html("target element" + ":" + event.target);
    })
    // given the element name exactly such as h2,p,div etc
    $("#box1").on("click", function (event) {
        $(".test").html("target element" + ":" + event.target.nodeName);
    })
    //event.target.innerHTML ets you get or set the HTML content inside an element.

    $("#box1").on("click", function (event) {
        $(".test").html("target element" + ":" + event.target.innerHTML);
    })
    //event.preventDefault() is used to prevent or stop default behavior of any html element
    $("#prevent").click(function (event) {
        event.preventDefault();

    })
    //event.stopPropagation() is used to stop the event from bubbling up to parent elements
    $("#box1").click(function (event) {
        alert("this is div");
    })
    $("#box1 h2").click(function (event) {
        alert("this is sub heading");
    })
    $("#box1 p").click(function (event) {
        event.stopPropagation();
        alert("this is paragrpaph");
    })
    $("#box1 button").click(function (event) {
        event.stopPropagation();
        alert("this is button " + event.isPropagationStopped());// returns true or false if event.stopPropagation() is apply or not
    })
})