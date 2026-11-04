(function () {
    "use strict";

    const token = localStorage.getItem("token");

    if (!token || !token.trim()) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.replace("login.html");
    }
})();
