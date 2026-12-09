// Q2 - Product Highlight (E-Commerce UX)
// Author: Abhay Pratap Singh

$(document).ready(function () {
  // 4. attribute selector - grabs only cards where data-discount="true"
  // then I add a class and a small "SALE" tag at the top of each one
  $('.product[data-discount="true"]')
    .addClass("discounted")
    .prepend('<span class="sale-tag">SALE</span>');

  // 1. clicking anywhere on the card toggles the yellow highlight
  $(".product").on("click", function () {
    $(this).toggleClass("highlight");
  });

  // 2. .hover(in, out) - show the specs list on mouse enter, hide it on leave
  // .find() looks for .specs only inside the card being hovered
  $(".product").hover(
    function () {
      $(this).find(".specs").stop(true, true).slideDown(200);
    },
    function () {
      $(this).find(".specs").stop(true, true).slideUp(200);
    }
  );

  // 3. favourite button toggles the "selected" class
  $(".fav").on("click", function (e) {
    // stopPropagation so the card click (highlight) doesn't also fire
    e.stopPropagation();
    $(this).toggleClass("selected");
  });

  // 5. add to cart checks the data-stock attribute of the parent card
  $(".add-cart").on("click", function (e) {
    e.stopPropagation();

    // .closest() walks up to the card, .data('stock') reads data-stock
    var $card = $(this).closest(".product");
    var name = $card.find("h3").text();

    if ($card.data("stock") === "out") {
      alert("Sorry! " + name + " is out of stock right now.");
    } else {
      alert(name + " was added to your cart.");
    }
  });
});
