

terminal_write_line('INITIATING...');
terminal_run_intro();

var deploy = _document.getElementById('deploy');
if (deploy) {
	if (!gl) {
		deploy.disabled = true;
		_document.getElementById('controls').textContent = 'UNDERRUN needs WebGL to play.';
	}
	deploy.addEventListener('click', deploy_player, { once: true });
} else if (gl) {
	_document.addEventListener('click', deploy_player, { once: true });
}

function deploy_player() {
	if (deploy) _document.getElementById('launch').hidden = true;
	terminal_cancel();
	terminal_write_line('INITIATING...');
	audio_init();
	renderer_init();

	load_image('q2', function() {
		terminal_hide();
		renderer_bind_image(this);
		next_level(function() {
			time_last = performance.now();
			game_tick();
			c.dataset.arcadeReady = 'true';
		});
	});
}


