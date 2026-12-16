# Learning Cycle tracker page

`app.html` is the page (layout and buttons) for the Learning Cycle tracker.
It holds no student data. The Apps Script project loads this file, fills in
`__PAYLOAD__` with the signed-in person's data from the Google Sheet, and
serves it only to Yuma Union accounts. Opening this file directly does nothing.
