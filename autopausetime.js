// NAME: Auto Pause Time
// DESCRIPTION: Auto Gap Between Songs

(function pauseTime() {
	let pausetime = 0;
	Spicetify.Player.addEventListener("songchange", (event) => {
		const data = Spicetify.Player.data || Spicetify.Queue;
		if (!data || pausetime == 0) return;
        Spicetify.Player.togglePlay();
        setTimeout(() => { Spicetify.Player.togglePlay(); }, pausetime)
	});
	const button = new Spicetify.Playbar.Button("Delay", "clock", () => {
        pausetime += 1000
        Spicetify.showNotification("New change delay: " + pausetime/1000 + " seconds");
    });
	button.element.oncontextmenu = () => {
		if(pausetime == 0)
		{
			Spicetify.showNotification("Can't delay below 0");
			return;
		}
		pausetime -= 1000
		Spicetify.showNotification("New change delay: " + pausetime);
	};
})();

