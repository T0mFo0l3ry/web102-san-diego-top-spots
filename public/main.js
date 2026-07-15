$(document).ready(function() {
    
    $.getJSON("data.json", function(data) {
        
        
        $.each(data, function(index, spot) {
            
            
            var googleMapsUrl = `https://www.google.com/maps?q=${spot.location[0]},${spot.location[1]}`;
            
            
            var row = `
                <tr>
                    <td>${spot.name}</td>
                    <td>${spot.description}</td>
                    <td>
                        <a href="${googleMapsUrl}" target="_blank" class="btn">Open in Maps</a>
                    </td>
                </tr>
            `;
            
           
            $('#top-spots-table tbody').append(row);
        });
    });
});