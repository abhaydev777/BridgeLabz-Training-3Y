

//Selectors
$(document).click(function () {
    // Element selector
    $("p").on("click", function () {
        // console.log("Paragraph clicked", this);
        //$("p").hide();
        // $(this).hide();
    });

    // ID selector
    // $("#second").on("click", function () {
    //     console.log("Second element clicked", this);
    // });

    // Class selector
    // $(".third").on("click", function () {
    //     console.log("Third element clicked", this);
    // });

    //other selectors
    // $("*").click();
    // $("p.third").click();

    //Events in jQuery -> practice
    //mouse events = click, dbclick, mouseenter, mouseleave
    // $("p").dblclick(function(){
    //     console.log("Paragraph double clicked", this);
    // });
    // $("p").mouseenter(function(){
    //     console.log("Paragraph mouse entered", this);
    // });
    // $("p").mouseleave(function(){
    //     console.log("Paragraph mouse left", this);
    // });




    //keyboard events = keydown, MediaKeyStatusMap, keypress
    // $("input").keydown(function(){
    //     console.log("Input key down", this);
    // });
    // $("input").keypress(function(){
    //     console.log("Input key pressed", this);
    // });
    // $("input").keyup(function(){
    //     console.log("Input key up", this);
    // });




    //form events = submit, change, focus, blur
    // $("input").submit(function(){
    //     console.log("Input submitted", this);
    // });
    // $("input").change(function(){
    //     console.log("Input changed", this);
    // });
    // $("input").focus(function(){
    //     console.log("Input focused", this);
    // });




    //document/window events = load, unload, scroll, resize
    // $(window).load(function(){
    //     console.log("Window loaded", this);
    // });
    // $(window).unload(function(){
    //     console.log("Window unloaded", this);
    // });
    // $(window).scroll(function(){
    //     console.log("Window scrolled", this);
    // });
    // $(window).resize(function(){
    //     console.log("Window resized", this);
    // });



    //Demoing on method
    // $("p").on({
    //     "click": function() {
    //         console.log("Paragraph clicked", this);
    //     },
    //     "mouseenter": function () {
    //         console.log("Paragraph mouse entered", this);
    //     },
    //     "mouseleave": function () {
    //         console.log("Paragraph mouse left", this);
    //     }
    // });

    //JQuery Effects
    //show(), hide(), toggle(), slideUp(), slideDown(), slideToggle(), fadeIn(), fadeOut(), fadeToggle(), fadeTo()
    // $("div").slideUp(2000);
    // $("div").slideDown(2000);
    // $("div").slideToggle(2000);
    // $("div").fadeIn(2000);
    // $("div").fadeOut(2000);
    // $("div").fadeToggle(2000);
    // $("div").fadeTo(2000, 0.5);

    //Animations in jQuery
    //animate(), stop(), delay(), queue(), dequeue()
    $("#gla").animate({
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        backgroundColor: "red",
    }, 2000);
    $("#gla").stop(2000);
    $("#gla").delay(2000);
    $("#gla").queue(function(){
        console.log("Animation queued", this);
    });
    $("#gla").dequeue();

    $("#textarea").val("this is my new textarea text");
    // $("textarea").html("this is my new textarea text1");
    // $("#input").html("hello gla1");
    $("#input").val("hello gla");
    // $("#input").empty();
    $('#gla').text('You are good');
    $('#gla').remove();

    

    //css properties in jQuery
    $("#gla").addClass("myClass");
    $("#gla").removeClass("myClass");
    $("#gla").toggleClass("myClass");
    $("#gla").css("backgroundColor", "red");
    $("#gla").css("backgroundColor", "blue");
    $("#gla").css("backgroundColor", "green");
    $("#gla").css("backgroundColor", "yellow");
    $("#gla").css("backgroundColor", "purple");
    $("#gla").css("backgroundColor", "orange");

    //Ajax in JQuery
    // $.get("https://code.jquery.com/jquery-4.1.0.js", function (data, status) {
    //     alert(data);
    // });

    // $.get("https://code.jquery.com/jquery-4.1.0.js", function (data, status) {
    //     alert(status);
    // });

    // $.post("https://code.jquery.com/jquery-4.1.0.js"),
    // {
    //     name: 'GLA', chanel: "gla.com"
    // }, 
    // function (data, status) {
    //     alert(status);
    // }

    // $("button").click(function () {
    //     $.post(
    //         "https://typicode.com",
    //         {
    //             name: "GLA",
    //             chanel: "gla.com"
    //         },
    //         function (data, status) {
    //             console.log(data);
    //             alert(status);
    //         }
    //     );
    // });
    
    
    
});

$(document).ready(function () {

    $("#postBtn").click(function () {
        $.post(
            "https://jsonplaceholder.typicode.com/posts",
            {
                name: "GLA",
                chanel: "gla.com"
            },
            function (data, status) {
                console.log("Server Response:", data);
                alert("Status: " + status + "\nName: " + data.name + "\nID: " + data.id);

                // Also update paragraph 1 on the page dynamically
                $("#p1").text("Server saved: " + data.name + " (" + data.chanel + ") - ID: " + data.id);
            }
        ).fail(function (xhr) {
            console.error("Error:", xhr.status, xhr.statusText);
            alert("Request failed! Check Console.");
        });
    });

});