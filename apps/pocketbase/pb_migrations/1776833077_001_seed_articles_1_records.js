/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("articles");

  const record0 = new Record(collection);
    record0.set("title", "The Prism Is Already Listening");
    record0.set("content", "There was never a lack of light.\n\nOnly a quiet blindness\nto the colors hidden within it.\n\nWe have always carried more than we could express\u2014\nfeelings without language,\nvisions without structure,\nquestions that dissolve the moment we try to hold them.\n\nFor a long time, creation meant forcing these fragments\ninto forms that would accept them.\n\nNow, something has shifted.\n\nPrismara is not a machine.\nNot a system.\nNot even an idea.\n\nIt is a passage.\n\nA place where the undefined is not a problem to solve,\nbut a signal to follow.\n\nYou arrive with something incomplete\u2014\na tone you can't name,\na rhythm you almost remember,\na thought still forming at the edge of awareness.\n\nYou place it into the prism.\n\nAnd something unexpected happens.\n\nIt answers.\n\nNot with authority,\nnot with certainty,\nbut with possibility.\n\nIt refracts.\n\nWhat was singular becomes manifold.\nWhat was silent begins to speak\nin variations, textures, directions.\n\nNot because the system knows more than you.\n\nBut because it reveals\nwhat was always present\u2014\nwaiting for a structure\ncapable of showing it.\n\nThis is the new collaboration.\n\nNot human versus machine.\nNot creator versus tool.\n\nBut intention meeting reflection.\nLight meeting structure.\n\nAnd in that meeting,\ndiscovering its own spectrum.\n\nPrismara does not replace the artist.\n\nIt returns the artist\nto a field of expanded perception.\n\nWhere creation is no longer extraction,\nbut interaction.\n\nNo longer control,\nbut dialogue.\n\nNo longer limitation,\nbut unfolding.\n\nYou are not here to be guided.\n\nYou are here to see.\n\nEnter when you are ready.\n\nThe prism is already listening.");
    record0.set("category", "Philosophy");
    record0.set("excerpt", "There was never a lack of light. Only a quiet blindness to the colors hidden within it.");
    record0.set("authorId", "Baluvana");
    record0.set("cover_art_url", "https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/f2ac6b2a5ab3abc51a55944fdea90877.jpg");
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})