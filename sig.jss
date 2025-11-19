function startTracking() {
    const tracker = new tracking.ObjectTracker('face');
    tracker.setInitialScale(4);
    tracker.setStepSize(2);
    tracker.setEdgesDensity(0.1);

    trackerTask = tracking.track(video, tracker);

    tracker.on('track', function(event) {
        context.clearRect(0, 0, canvas.width, canvas.height);

        if (event.data.length === 0) {
            updateStatus('No faces detected.');
            return;
        }

        updateStatus('Faces detected: ' + event.data.length);

        event.data.forEach(function(rect) {
            context.strokeStyle = '#22c55e';
            context.lineWidth = 3;
            context.strokeRect(rect.x, rect.y, rect.width, rect.height);
        });
    });
}