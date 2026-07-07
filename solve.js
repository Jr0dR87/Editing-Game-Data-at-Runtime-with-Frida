// Waits for Frida's Java bridge to be ready before running Java code.
Java.perform(function () {
    // Finds live instances of MainActivity currently present in the Java heap.
    Java.choose("com.example.coingame.MainActivity", {
        // Runs once for each matching instance found in memory.
        onMatch: function (instance) {
            console.log("[*] Found MainActivity instance");
            console.log("[*] Current coinCount: " + instance.coinCount.value);
            instance.coinCount.value = 10;
            console.log("[+] coinCount set to: " + instance.coinCount.value);
            // Executes code on the Android main (UI) thread to safely interact with UI components.
            Java.scheduleOnMainThread(function () {
                instance.updateUI();
                console.log("[+] updateUI() called — UI refresh triggered");
            });
        },
        // Called after all matching instances have been processed.
        onComplete: function () {
            console.log("[+] Script has completed.");
        }
    });
});
