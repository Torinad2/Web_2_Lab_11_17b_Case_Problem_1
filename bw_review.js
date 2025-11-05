"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 11
   Case Problem 1

   Author: Nikita Baiborodov
   Date:   11/03/2025
   
   Filename: bw_review.js
	
   Functions List:

   init()
      Initializes the contents of the web page and sets up the
      event handlers.
      
   lightStars(e)
      Function that colors the stars representing the user rating
      for the book.
      
   turnOffStars(e)
      Function that restores the stars to empty colors, removing
      the user rating for the book.

   updateCount()
      Updates the count of characters in the wordCountBox
      element.

   countCharacters(textStr)
      Returns the number of a non-whitespace characters
      within textStr

*/

window.onload = init;

function init() {

   /* Step 5a: Declare the stars variable that stores an object collection of the reviewing stars, referenced
      by the selector span#stars img */
   var stars = document.querySelectorAll("span#stars img");

   /* Step 5b: Loop through the star collection and for each star image in the collection, change the cursor style
      to pointer and add an event listener to run the lightStars() function in response to the mouseenter event */
   for (var i = 0; i < stars.length; i++) {
      stars[i].style.cursor = "pointer";
      stars[i].addEventListener("mouseenter", lightStars, false);
   }

   /* Step 5c: After the for loop, add an event listener to the comment text area box that runs updateCount() in
      response to the keyup event */
   var commentBox = document.getElementById("comment");
   commentBox.addEventListener("keyup", updateCount, false);
}

function lightStars(e) {

   /* Step 6a: Store the value of the alt attribute of the event target in starNumber */
   var starNumber = parseInt(e.target.alt, 10);

   /* Step 6b: Declare stars variable containing the object collection referenced by selector span#stars img */
   var stars = document.querySelectorAll("span#stars img");

   /* Step 6c: Loop through the stars collection from 0 up to starNumber. Light each star by changing the src
   attribute to bw_star2.png */
   for (var i = 0; i < starNumber; i++) {
      stars[i].src = "bw_star2.png";
   }

   /* Step 6d: Loop through the rest of the stars to unlight them, setting src back to bw_star.png */
   for (var j = starNumber; j < 5; j++) {
      stars[j].src = "bw_star.png";
   }

   /* Step 6e: Change the value of the input box with id “rating” to starNumber (current hover value) */
   document.getElementById("rating").value = starNumber;

   /* Step 6f: When the mouse moves off a star image, unlight stars by running turnOffStars() */
   e.target.addEventListener("mouseleave", turnOffStars, false);

   /* Step 6g: If user clicks a star image, remove the mouseleave event so moving off the star does not
   remove the rating */
   e.target.addEventListener("click", function() {
      e.target.removeEventListener("mouseleave", turnOffStars, false);
   }, false);
}

function turnOffStars() {

   /* Step 7a: Declare the stars variable containing the object collection referenced by span#stars img */
   var stars = document.querySelectorAll("span#stars img");

   /* Step 7b: Loop through all images in the stars collection and change the src attribute of each image
      to the bw_star.png file */
   for (var i = 0; i < stars.length; i++) {
      stars[i].src = "bw_star.png";
   }

   /* Step 7c: Change the value of the rating input box to an empty text string */
   document.getElementById("rating").value = "";
}

function updateCount() {

   /* Step 8a: Declare the commentText variable that references the value stored in the comment text area box */
   var commentText = document.getElementById("comment").value;

   /* Step 8b: Use the countCharacters() function with commentText as the parameter to calculate the number
      of characters in commentText. Store the value in the charCount variable. */
   var charCount = countCharacters(commentText);

   /* Step 8c: Declare the wordCountBox variable that references the wordCount input box */
   var wordCountBox = document.getElementById("wordCount");

   /* Step 8d: Change the value stored in the wordCount input box to the text string charCount/1000 */
   wordCountBox.value = charCount + "/1000";

   /* Step 8e: If charCount is greater than 1000, change the style of the wordCount input box to a white font on
      a red background. Otherwise, set the style to a black font on a white background. */
   if (charCount > 1000) {
      wordCountBox.style.color = "white";
      wordCountBox.style.backgroundColor = "red";
   } else {
      wordCountBox.style.color = "black";
      wordCountBox.style.backgroundColor = "white";
   }
}

/*=================================================================*/

function countCharacters(textStr) {
   var commentregx = /\s/g;
   var chars = textStr.replace(commentregx, "");
   return chars.length;
}   