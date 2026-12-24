/* Resume & Bio-data site: jQuery behaviour shared by all pages */
$(function () {
// footer year
$('#year').text(new Date().getFullYear());

// mobile menu toggle
$('.menu-btn').on('click', function () {
var open = $('nav').toggleClass('open').hasClass('open');
$(this).attr('aria-expanded', open);
});

// highlight the current page in the navigation
var page = location.pathname.split('/').pop() || 'index.html';
$('nav a').each(function () {
if ($(this).attr('href') === page) { $(this).addClass('active').attr('aria-current', 'page'); }
});

// skill bars: animate to the level stored in data-level
$('.bar span').each(function () {
$(this).animate({ width: $(this).data('level') + '%' }, 900);
});

// project filter buttons
$('.filters button').on('click', function () {
var f = $(this).data('filter');
$('.filters button').removeClass('on');
$(this).addClass('on');
$('.proj').each(function () {
var show = f === 'all' || $(this).data('type') === f;
$(this).toggle(show);
});
});

// contact form validation (no server: shows a confirmation on the page)
$('#contactForm').on('submit', function (e) {
e.preventDefault();
var ok = true;
var name = $.trim($('#cname').val());
var email = $.trim($('#cemail').val());
var phone = $.trim($('#cphone').val());
var reason = $('#creason').val();
var msg = $.trim($('#cmsg').val());
var copy = $('#ccopy').is(':checked');

function fail(sel, text) { $(sel).addClass('bad').next('.err').text(text); ok = false; }
function pass(sel) { $(sel).removeClass('bad').next('.err').text(''); }

if (name.length < 3) { fail('#cname', 'Enter your full name (at least 3 characters).'); } else { pass('#cname'); }
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fail('#cemail', 'Enter a valid email address.'); } else { pass('#cemail'); }
if (phone !== '' && !/^[6-9][0-9]{9}$/.test(phone)) { fail('#cphone', 'Enter a valid 10-digit mobile number.'); } else { pass('#cphone'); }
if (!reason) { fail('#creason', 'Select a reason for contact.'); } else { pass('#creason'); }
if (msg.length < 10) { fail('#cmsg', 'Write a message of at least 10 characters.'); } else { pass('#cmsg'); }
if (!copy) { $('#ccopy').closest('label').next('.err').text('Please confirm the details are accurate.'); ok = false; } else { $('#ccopy').closest('label').next('.err').text(''); }

if (ok) {
$('#sentName').text(name);
$('.ok').slideDown();
this.reset();
} else {
$('.ok').hide();
}
});

// clear checkbox error immediately when toggled
$('#ccopy').on('change', function () {
if ($(this).is(':checked')) {
$(this).closest('label').next('.err').text('');
}
});
});
