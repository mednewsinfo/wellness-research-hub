$(document).ready(function() {
	// dateChange
	var lang = document.documentElement.lang ?? 'default';
	var date1 = new Date(); date1.setDate(date1.getDate() - 6);
	var date2 = new Date(); date2.setDate(date2.getDate());
	const options = { year: 'numeric', month: 'long', day: 'numeric' };
	$('.date1').html(date1.toLocaleDateString('default', options));
	$('.date2').html(date2.toLocaleDateString('default', options));
	$('[daysago]').each( function() {
		var date = new Date();
		date.setDate(date.getDate() - $(this).attr('daysago'));
		$(this).html(date.toLocaleDateString(lang, options));
	});
	$('[d]').each( function() {
		var date = new Date();
		date.setDate(date.getDate() + Number($(this).attr('d')));
		$(this).html(date.toLocaleDateString(lang, options));
	});

	// monthChange
	var date1 = new Date();
	var date2 = new Date(date1.getFullYear(), (date1.getMonth()+1)%12, 1);
	var date3 = new Date(date1.getFullYear(), (date1.getMonth()-1)%12, 1);
	$('.month1').html(date1.toLocaleString(lang, { month: 'long' }));
	$('.month2').html(date2.toLocaleString(lang, { month: 'long' }));
	$('.prev_month').html(date3.toLocaleString(lang, { month: 'long' }));
	$('.month').html(date1.toLocaleString(lang, { month: 'long' }));
	$('.month-next').html(date2.toLocaleString(lang, { month: 'long' }));
	$('.month-prev').html(date3.toLocaleString(lang, { month: 'long' }));

	// linksScrollForm
	$('a').click(function(e) {
		if(!$(this).attr('noprevent')) {
			e.preventDefault();
			var form = $("#order-now").length ? $("#order-now") : $("#form-wrap").length ? $("#form-wrap") :  $("#form");
			if(form.length) { $('html, body').animate({ scrollTop: form.offset().top-5 }, 200); }
		}
	});
});
