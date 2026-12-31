document.getElementById("contactForm").addEventListener("submit", submitForm);

function submitForm(e) {
    e.preventDefault();
    var name = getElementVal("name").trim();
    var email = getElementVal("emailid").trim();
    var phnumber = getElementVal("phnumber").trim();
    var subject = getElementVal("subject").trim();
    var message = getElementVal("message").trim();

    var whatsappNumber = "9779869663642";
    var whatsappText =
        "*New Portfolio Inquiry*\n" +
        "------------------------\n" +
        "*Name:* " + name + "\n" +
        "*From (WhatsApp):* " + phnumber + "\n" +
        "*Email:* " + email + "\n" +
        "*Subject:* " + subject + "\n\n" +
        "*Message:*\n" + message;

    var whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(whatsappText);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    showInquiryCard({
        name: name,
        email: email,
        phnumber: phnumber,
        subject: subject,
        message: message,
        whatsappUrl: whatsappUrl
    });

    document.getElementById("contactForm").reset();
}

function showInquiryCard(data) {
    var alertBox = document.querySelector(".alert");
    if (!alertBox) return;

    alertBox.className = "alert inquiry-card";
    alertBox.textContent = "";

    var header = document.createElement("div");
    header.className = "inquiry-card-header";

    var badge = document.createElement("span");
    badge.className = "inquiry-card-badge";
    badge.innerHTML = '<i class="fa fa-whatsapp" aria-hidden="true"></i>';

    var titleWrap = document.createElement("div");
    titleWrap.className = "inquiry-card-title-wrap";

    var title = document.createElement("strong");
    title.textContent = "Ready to Send on WhatsApp";

    var subtitle = document.createElement("span");
    subtitle.textContent = "To: +977 9869663642";

    titleWrap.appendChild(title);
    titleWrap.appendChild(subtitle);
    header.appendChild(badge);
    header.appendChild(titleWrap);

    var details = document.createElement("div");
    details.className = "inquiry-card-details";

    var rows = [
        ["Name", data.name],
        ["WhatsApp", data.phnumber],
        ["Email", data.email],
        ["Subject", data.subject],
        ["Message", data.message]
    ];

    rows.forEach(function (pair) {
        var row = document.createElement("div");
        row.className = "inquiry-card-row";
        var label = document.createElement("span");
        label.className = "inquiry-label";
        label.textContent = pair[0] + ":";
        var val = document.createElement("span");
        val.className = "inquiry-value";
        val.textContent = pair[1];
        row.appendChild(label);
        row.appendChild(val);
        details.appendChild(row);
    });

    var actions = document.createElement("div");
    actions.className = "inquiry-card-actions";
    var link = document.createElement("a");
    link.href = data.whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "btn btn-style inquiry-wa-btn";
    link.innerHTML = '<i class="fa fa-whatsapp mr-2" aria-hidden="true"></i>Open WhatsApp';
    actions.appendChild(link);

    alertBox.appendChild(header);
    alertBox.appendChild(details);
    alertBox.appendChild(actions);
    alertBox.style.display = "block";
}

function getElementVal(id) {
    return document.getElementById(id).value;
}
