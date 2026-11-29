/* i'm deleting all the code in this and starting over, because i didn't realize this week's homework actually goes over the exact thing i was struggling to figure out. i wish i had done it before working on the site. i think i'll be happier with the result this time, even if it's worse? */

/* this is a mess of pure jank i've just kind of hacked together after rereading how the hell any of this works and i dont even know if its gonna work. i mean, it should work? i dont see anything wrong with it. either its going to work immediately, which i wont like, or itll take four to five thousand extra commits to get anything done, which i also wont like. */

/* this whole fetch thing is, kind of strange. i still dont think i quite understand what its doing? i dont remember seeing it in the homework when i went through the forms, i went through examples i've seen people doing on stackoverflow that they said worked, as far as i can tell its just talking to the form script and asking it to run but im really wading through stuff i dont understand. i didnt even really write that app script, its something lightweight my friend helped make (and i use help lightly i barely understood a word of what she was saying) because its outside the scope of the class and i dont think i'll be able to actually learn how to write something like that in a reasonable amount of time when i just want to be able to answer questions people ask about the blog. this is frustrating. i did not enjoy this. im still not happy with it because i still had to filter through god knows how many users also suffering on stackoverflow just to figure out what i should be doing. so much of it was this xhr thing that seemed way more complicated than this and i absolutely did not want to try and learn it on the spot?? i havent even tested the damn thing yet im just yapping because this was a genuinely frustrating process. i hope i can find another nice use of javascript on the site, i havent needed it for anything im doing and im not actually sure what i would need it for anyways. i dont know. im done. im gonna bugfix this mess because im assuming its just going to explode immediately. */


// man you know code isnt going to work if i dont tell it what form its supposed to be using, "form.onsubmit" yeah right this is what i get for not sleeping enough

document.getElementById("contact-form").onsubmit = async function() {
  // apparently if i dont use this little doohickey the page just refreshes and it immediately deletes what it was trying to send! thats so cool. thats so awesome.
  event.preventDefault();
  
  // tell the user we doin something
  // this doesnt show up but im gonna assume its because checking if result is true is failing immediately so it just skips it and im gonna hope it resolves itself...
  document.getElementById("status").innerHTML = "Submitting form...";

  // get the form stuff
  var formData = new FormData(document.getElementById("contact-form"));

  // go get this thingy and tell it to work its magic
  var result = await fetch("https://script.google.com/macros/s/AKfycbzFADi1MC-cgMzcL3gm53g8XTaNEzD4iFKvKdquawzkEKFH1jlsLUhYj_QHvdhmcCXH/exec", {
    method: "POST",
    body: formData
  });

  /* so it is making it to the sheet. which is good! im happy about that. but the status is fucked up. so result doesnt return true?? does it return anything??? im so used to being able to push basically anything to a variable in spire and have it return true if it works that i didnt really expect this. then again spire doesnt let me do that with asyncs i have to await those but thats like not that big of a deal. im just gonna throw some logs around and see if i can figure out what the hell its returning and if i can read it?? */

  // what the hell is a promise?????
  console.log(result);

  // im gonna hope this returns a true or false if it succeeds or fails im not sure what else it would do
  // should probably just look it up but whatever
  // oh, apparently i just do .ok and that just works? i guess?
  // it didnt just work but apparently async methods arent a crazy thing megacrit made theyre just an actual thing and im supposed to use that here, thats really cool actually i hope this works it would be so cool
  if (result.ok) {
    // everything goes well
    console.log("working??");
    document.getElementById("status").innerHTML = "Message sent to inbox! I'll get to it when I can!";
    document.getElementById("contact-form").reset();
  } else {
    // everything goes wrong
    console.log("not working??");
    document.getElementById("status").innerHTML = "There was a problem submitting your message. Please contact me another way and I'll get to it when I can!";
  }
}