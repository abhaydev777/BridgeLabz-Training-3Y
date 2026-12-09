// Q1 - Real-Time Live Search (jQuery AJAX)
// Author: Abhay Pratap Singh

$(function () {
  var API_URL = "http://localhost:3001/products";
  var FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="100%" height="100%" fill="#e2e8f0"/>' +
    '<text x="50%" y="50%" fill="#64748b" font-family="sans-serif" font-size="16" text-anchor="middle" dominant-baseline="middle">No image</text></svg>'
  );

  var debounceTimer = null;
  var currentRequest = null; // the AJAX request that is still running (if any)

  // Indian rupee formatting, e.g. 1499 -> ₹1,499
  var priceFormat = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });

  function renderProducts(products) {
    var $results = $("#results").empty();

    if (products.length === 0) {
      $("#no-results").prop("hidden", false);
      return;
    }

    $("#no-results").prop("hidden", true);

    $.each(products, function (i, product) {
      // building elements with .text()/.attr() instead of an HTML string,
      // so data from the API can't inject any HTML into the page
      var $img = $("<img>", { src: product.image, alt: product.name, loading: "lazy" })
        .on("error", function () {
          $(this).off("error").attr("src", FALLBACK_IMG);
        });

      var $card = $('<article class="product-card"></article>')
        .append($img)
        .append(
          $('<div class="info"></div>')
            .append($("<h3>").text(product.name))
            .append($('<p class="price"></p>').text(priceFormat.format(product.price)))
        );

      $results.append($card);
    });
  }

  function search(term) {
    // if the user is still typing, cancel the old request so an older
    // (slower) response can't overwrite the newer results
    if (currentRequest) {
      currentRequest.abort();
    }

    $("#loading").prop("hidden", false);
    $("#error").prop("hidden", true);

    // GET /products?q=term  -> json-server does a full text search with "q"
    // jQuery builds the query string from the data object and encodes it for me
    currentRequest = $.ajax({
      url: API_URL,
      method: "GET",
      data: { q: term },
      dataType: "json"
    })
      .done(function (products) {
        renderProducts(products);
        $("#meta").text(
          term === ""
            ? "Showing all " + products.length + " products"
            : products.length + " result(s) for \"" + term + "\""
        );
      })
      .fail(function (xhr, status) {
        if (status === "abort") {
          return; // we cancelled it ourselves, not a real error
        }
        $("#results").empty();
        $("#no-results").prop("hidden", true);
        $("#meta").text("");
        $("#error")
          .text("Could not reach the API (" + API_URL + "). Is json-server running on port 3001?")
          .prop("hidden", false);
      })
      .always(function (data, status) {
        if (status !== "abort") {
          $("#loading").prop("hidden", true);
          currentRequest = null;
        }
      });
  }

  // debounce: wait 250ms after the last key press before calling the API
  $("#search").on("input", function () {
    var term = $.trim($(this).val());

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      search(term);
    }, 250);
  });

  // show everything when the page first loads
  search("");
});
