$(function () {
$("#year").text(new Date().getFullYear());

var page = location.pathname.split("/").pop() || "index.html";
$("#mainnav a").each(function () {
if ($(this).attr("href") === page) {
$(this).addClass("active");
}
});

$(".menu-btn").on("click", function () {
var open = $("#mainnav").toggleClass("open").hasClass("open");
$(this).attr("aria-expanded", open);
});

$(".filters button").on("click", function () {
var f = $(this).data("filter");
$(".filters button").removeClass("on");
$(this).addClass("on");
if (f === "all") {
$(".proj").show();
} else {
$(".proj").hide().filter('[data-type="' + f + '"]').show();
}
});

$("#contactForm").on("submit", function (e) {
e.preventDefault();
var ok = true;
var name = $.trim($("#cname").val());
var email = $.trim($("#cemail").val());
var msg = $.trim($("#cmsg").val());

$(".err").text("");
$(".ok").hide();

if (name.length < 2) {
$("#cname").next(".err").text("Please enter your name.");
ok = false;
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
$("#cemail").next(".err").text("Please enter a valid email address.");
ok = false;
}
if (msg.length < 10) {
$("#cmsg").next(".err").text("Please enter a message (at least 10 characters).");
ok = false;
}

if (ok) {
$("#sentName").text(name);
$(".ok").show();
this.reset();
}
});
});
