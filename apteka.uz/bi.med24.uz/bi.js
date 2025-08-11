function BI() {
    return BI;
}

// we'll store the plugins in this object
BI.store = {
    url: 'https://bi.med24.uz/api/v1/events',
};

// Sending Events to bi.med24.uz/api/v1/events
BI.track = function(name, fields) {
    //BI.store[name] = pluginFn;
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const utm_source = urlParams.get('utm_source');
    const utm_campaign = urlParams.get('utm_campaign');
    const utm_medium = urlParams.get('utm_medium');
    const utm_term = urlParams.get('utm_term');
    const utm_content = urlParams.get('utm_content');
    var xhr = new XMLHttpRequest();
    xhr.open("POST", BI.store.url, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
    xhr.send(JSON.stringify({
        event_name: name,
        event_location: location.protocol + '//' + location.host + location.pathname,
        group: fields?.group,
        session_id: fields?.session_id,
        utm_source: utm_source,
        utm_campaign: utm_campaign,
        utm_medium: utm_medium,
        utm_term: utm_term,
        utm_content: utm_content,
    }));
};
