# Speech to ISL (Indian Sign Language) Translator

A comprehensive multilingual speech-to-Indian Sign Language system with real-time 3D avatar animation.

## 🌟 Features

- **✅ Multilingual Support**: Translate from any language to English using:
  - **Audio**: Whisper AI (auto-detects and translates to English)
  - **Text**: Transformer models (200+ languages → English)
- **✅ Real-time Speech Recognition**: Using OpenAI Whisper
- **✅ 3D Avatar Animation**: Realistic ISL signs using HamNoSys notation
- **✅ Auto Bone Mapping**: Works with any Mixamo/ReadyPlayerMe avatar
- **✅ 250+ ISL Signs**: Comprehensive English vocabulary dictionary
- **✅ Smooth Animations**: Bio-mechanically accurate hand and arm movements

## 🚀 Quick Start

### Prerequisites

- Python 3.8+
- Node.js (for serving frontend)
- A modern web browser (Chrome/Firefox recommended)

### Installation

1. **Install Backend Dependencies**:
```bash
cd backend
pip install -r requirements.txt
```

2. **Download Avatar Model** (if not already present):
   - Place your GLB avatar file in `frontend/models/human.glb`
   - Use ReadyPlayerMe or Mixamo avatars

### Running the Application

1. **Start Backend Server**:
```bash
cd backend
python app.py
```
Server will run at: `http://127.0.0.1:5000`

2. **Start Frontend** (in a new terminal):
```bash
cd frontend
python -m http.server 8000
```
Frontend will run at: `http://localhost:8000`

3. **Open Browser**:
   - Navigate to `http://localhost:8000`
   - Grant microphone permissions when prompted

## 📖 How to Use

### Text Input
1. Type any text in any language
2. Click "▶ Translate" or press Enter
3. Watch the avatar perform the ISL signs

### Voice Input
1. Click "🎙 Start Mic"
2. Speak in any language
3. Click "⏹ Stop" when done
4. The system will auto-translate and show signs

## 🎯 Language Flow

```
Any Language → Whisper/Transformer → English → HamNoSys → 3D ISL Signs
```

### Supported Languages (Audio & Text)

- English, Hindi, Tamil, Punjabi
- And 200+ more languages via NLLB transformer model

## 📁 Project Structure

```
Speech2ISL/
├── backend/
│   ├── app.py                 # Flask server with Whisper & Translation
│   ├── isl_nlp.py            # English → HamNoSys converter
│   ├── isl_dictionary.json   # 250+ ISL signs database
│   └── requirements.txt      # Python dependencies
├── frontend/
│   ├── index.html            # Main UI
│   ├── main.js               # Application logic
│   ├── SignEngine.js         # 3D animation engine
│   ├── avatar.js             # Avatar loader
│   ├── hamnosysMap.js        # HamNoSys → Pose mapping
│   ├── autoBoneMapper.js     # Auto bone detection
│   ├── style.css             # Styling
│   └── models/
│       └── human.glb         # 3D avatar model
└── README.md
```

## 🛠️ Technologies Used

### Backend
- **Flask**: Web server
- **OpenAI Whisper**: Speech recognition & translation
- **Transformers**: Text translation (NLLB-200)
- **PyTorch**: ML framework

### Frontend
- **Three.js**: 3D rendering
- **WebGL**: GPU-accelerated graphics
- **MediaRecorder API**: Audio capture
- **ES6 Modules**: Modern JavaScript

## 🔧 Configuration

### Change Backend Port
Edit `backend/app.py`:
```python
app.run(host="127.0.0.1", port=5000, debug=True)
```

### Change Frontend API URL
Edit `frontend/main.js`:
```javascript
const API_URL = "http://127.0.0.1:5000";
```

## 📝 Adding New Signs

1. Open `backend/isl_dictionary.json`
2. Add new entry:
```json
"word": {
  "gloss": "SIGN_NAME",
  "hamnosys": "hamflathand hampalmd hamchest"
}
```
3. Restart backend server

## 🐛 Troubleshooting

### Microphone Not Working
- Grant microphone permissions in browser
- Check browser console for errors
- Try HTTPS (mic requires secure context)

### Avatar Not Loading
- Check `frontend/models/human.glb` exists
- Verify GLB file is valid
- Check browser console for errors

### Translation Not Working
- First run downloads models (~600MB for translation)
- Ensure good internet connection
- Check backend logs for errors

### Backend Errors
```bash
# Reinstall dependencies
pip install --upgrade -r backend/requirements.txt

# Check backend logs
python backend/app.py
```

## 📊 Performance

- **Whisper Model**: ~140MB (base model)
- **Translation Model**: ~600MB (NLLB-distilled)
- **First Load**: 1-2 minutes (model download)
- **Translation**: 1-3 seconds
- **Animation**: 60 FPS smooth

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- More ISL signs in dictionary
- Better HamNoSys → pose mapping
- Facial expressions
- Two-handed signs
- Sentence-level grammar

## 📄 License

MIT License - feel free to use for educational and commercial purposes

## 🙏 Acknowledgments

- OpenAI Whisper for speech recognition
- Facebook NLLB for translation
- Three.js community
- HamNoSys notation system
- ReadyPlayerMe for avatars

## 📞 Support

For issues or questions, please check:
1. Browser console for frontend errors
2. Backend terminal for server errors
3. Ensure all dependencies are installed

---

**Enjoy translating to ISL! 🤟**
