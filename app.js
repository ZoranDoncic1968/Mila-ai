* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 15px;
}

.container {
    background: white;
    width: 100%;
    max-width: 480px;
    border-radius: 25px;
    padding: 20px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    display: flex;
    flex-direction: column;
    gap: 15px;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

header h1 {
    font-size: 1.4rem;
    color: #ff6b81;
}

#settings-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
}

#settings-panel {
    background: #f8f9fa;
    padding: 12px;
    border-radius: 12px;
    border: 1px solid #ddd;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

#settings-panel.hidden {
    display: none;
}

#settings-panel input {
    padding: 8px;
    border-radius: 8px;
    border: 1px solid #ccc;
}

#save-key-btn {
    background: #2ed573;
    color: white;
    border: none;
    padding: 8px;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
}

.info {
    font-size: 0.75rem;
    color: #666;
}

.mila-box {
    text-align: center;
    padding: 10px;
}

.avatar {
    font-size: 5rem;
    background: #fff0f3;
    width: 120px;
    height: 120px;
    line-height: 120px;
    border-radius: 50%;
    margin: 0 auto 10px;
    border: 4px solid #ff6b81;
    transition: transform 0.3s ease;
}

.avatar.listening {
    border-color: #2ed573;
    transform: scale(1.1);
    box-shadow: 0 0 20px rgba(46, 213, 115, 0.5);
}

.avatar.speaking {
    border-color: #ffa502;
    animation: bounce 0.6s infinite alternate;
}

@keyframes bounce {
    from { transform: translateY(0); }
    to { transform: translateY(-8px); }
}

.status {
    font-size: 1rem;
    color: #57606f;
    font-weight: 600;
}

.chat-box {
    background: #f1f2f6;
    border-radius: 15px;
    padding: 15px;
    height: 200px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.message {
    padding: 10px 14px;
    border-radius: 15px;
    font-size: 1.05rem;
    line-height: 1.4;
    max-width: 85%;
}

.mila-msg {
    background: #ff6b81;
    color: white;
    align-self: flex-start;
    border-bottom-left-radius: 4px;
}

.user-msg {
    background: #70a1ff;
    color: white;
    align-self: flex-end;
    border-bottom-right-radius: 4px;
}

.controls {
    text-align: center;
}

.mic-btn {
    width: 100%;
    padding: 18px;
    font-size: 1.3rem;
    font-weight: bold;
    color: white;
    background: #ff4757;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(255, 71, 87, 0.4);
    transition: background 0.2s;
}

.mic-btn:active {
    transform: scale(0.98);
}

.mic-btn.active {
    background: #2ed573;
}
