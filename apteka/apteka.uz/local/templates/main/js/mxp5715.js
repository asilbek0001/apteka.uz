function mxpTrack(event, properties = {}) {
    var data = {
        action: 'track',
        event: event,
        properties: properties
    };

    data.properties.path = location.pathname;

    $.post('/ajax/mxp.php', data);
}