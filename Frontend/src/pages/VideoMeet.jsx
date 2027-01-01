// import React, { useEffect, useRef, useState } from 'react'
// import io from "socket.io-client";
// import { Badge, IconButton, TextField } from '@mui/material';
// import { Button } from '@mui/material';
// import VideocamIcon from '@mui/icons-material/Videocam';
// import VideocamOffIcon from '@mui/icons-material/VideocamOff'
// import styles from "../styles/videoComponent.module.css";
// import CallEndIcon from '@mui/icons-material/CallEnd'
// import MicIcon from '@mui/icons-material/Mic'
// import MicOffIcon from '@mui/icons-material/MicOff'
// import ScreenShareIcon from '@mui/icons-material/ScreenShare';
// import StopScreenShareIcon from '@mui/icons-material/StopScreenShare'
// import ChatIcon from '@mui/icons-material/Chat'
// import server from '../environment';

// const server_url = server;

// var connections = {};

// const peerConfigConnections = {
//     "iceServers": [
//         { "urls": "stun:stun.l.google.com:19302" }
//     ]
// }

// export default function VideoMeetComponent() {

//     var socketRef = useRef();
//     let socketIdRef = useRef();

//     let localVideoref = useRef();

//     let [videoAvailable, setVideoAvailable] = useState(true);

//     let [audioAvailable, setAudioAvailable] = useState(true);

//     let [video, setVideo] = useState([]);

//     let [audio, setAudio] = useState();

//     let [screen, setScreen] = useState();

//     let [showModal, setModal] = useState(true);

//     let [screenAvailable, setScreenAvailable] = useState();

//     let [messages, setMessages] = useState([])

//     let [message, setMessage] = useState("");

//     let [newMessages, setNewMessages] = useState(3);

//     let [askForUsername, setAskForUsername] = useState(true);

//     let [username, setUsername] = useState("");

//     const videoRef = useRef([])

//     let [videos, setVideos] = useState([])

//     // TODO
//     // if(isChrome() === false) {


//     // }

//     useEffect(() => {
//         console.log("HELLO")
//         getPermissions();

//     })

//     let getDislayMedia = () => {
//         if (screen) {
//             if (navigator.mediaDevices.getDisplayMedia) {
//                 navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
//                     .then(getDislayMediaSuccess)
//                     .then((stream) => { })
//                     .catch((e) => console.log(e))
//             }
//         }
//     }

//     const getPermissions = async () => {
//         try {
//             const videoPermission = await navigator.mediaDevices.getUserMedia({ video: true });
//             if (videoPermission) {
//                 setVideoAvailable(true);
//                 console.log('Video permission granted');
//             } else {
//                 setVideoAvailable(false);
//                 console.log('Video permission denied');
//             }

//             const audioPermission = await navigator.mediaDevices.getUserMedia({ audio: true });
//             if (audioPermission) {
//                 setAudioAvailable(true);
//                 console.log('Audio permission granted');
//             } else {
//                 setAudioAvailable(false);
//                 console.log('Audio permission denied');
//             }

//             if (navigator.mediaDevices.getDisplayMedia) {
//                 setScreenAvailable(true);
//             } else {
//                 setScreenAvailable(false);
//             }

//             if (videoAvailable || audioAvailable) {
//                 const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: videoAvailable, audio: audioAvailable });
//                 if (userMediaStream) {
//                     window.localStream = userMediaStream;
//                     if (localVideoref.current) {
//                         localVideoref.current.srcObject = userMediaStream;
//                     }
//                 }
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     useEffect(() => {
//         if (video !== undefined && audio !== undefined) {
//             getUserMedia();
//             console.log("SET STATE HAS ", video, audio);

//         }


//     }, [video, audio])
//     let getMedia = () => {
//         setVideo(videoAvailable);
//         setAudio(audioAvailable);
//         connectToSocketServer();

//     }




//     let getUserMediaSuccess = (stream) => {
//         try {
//             window.localStream.getTracks().forEach(track => track.stop())
//         } catch (e) { console.log(e) }

//         window.localStream = stream
//         localVideoref.current.srcObject = stream

//         for (let id in connections) {
//             if (id === socketIdRef.current) continue

//             connections[id].addStream(window.localStream)

//             connections[id].createOffer().then((description) => {
//                 console.log(description)
//                 connections[id].setLocalDescription(description)
//                     .then(() => {
//                         socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
//                     })
//                     .catch(e => console.log(e))
//             })
//         }

//         stream.getTracks().forEach(track => track.onended = () => {
//             setVideo(false);
//             setAudio(false);

//             try {
//                 let tracks = localVideoref.current.srcObject.getTracks()
//                 tracks.forEach(track => track.stop())
//             } catch (e) { console.log(e) }

//             let blackSilence = (...args) => new MediaStream([black(...args), silence()])
//             window.localStream = blackSilence()
//             localVideoref.current.srcObject = window.localStream

//             for (let id in connections) {
//                 connections[id].addStream(window.localStream)

//                 connections[id].createOffer().then((description) => {
//                     connections[id].setLocalDescription(description)
//                         .then(() => {
//                             socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
//                         })
//                         .catch(e => console.log(e))
//                 })
//             }
//         })
//     }

//     let getUserMedia = () => {
//         if ((video && videoAvailable) || (audio && audioAvailable)) {
//             navigator.mediaDevices.getUserMedia({ video: video, audio: audio })
//                 .then(getUserMediaSuccess)
//                 .then((stream) => { })
//                 .catch((e) => console.log(e))
//         } else {
//             try {
//                 let tracks = localVideoref.current.srcObject.getTracks()
//                 tracks.forEach(track => track.stop())
//             } catch (e) { }
//         }
//     }





//     let getDislayMediaSuccess = (stream) => {
//         console.log("HERE")
//         try {
//             window.localStream.getTracks().forEach(track => track.stop())
//         } catch (e) { console.log(e) }

//         window.localStream = stream
//         localVideoref.current.srcObject = stream

//         for (let id in connections) {
//             if (id === socketIdRef.current) continue

//             connections[id].addStream(window.localStream)

//             connections[id].createOffer().then((description) => {
//                 connections[id].setLocalDescription(description)
//                     .then(() => {
//                         socketRef.current.emit('signal', id, JSON.stringify({ 'sdp': connections[id].localDescription }))
//                     })
//                     .catch(e => console.log(e))
//             })
//         }

//         stream.getTracks().forEach(track => track.onended = () => {
//             setScreen(false)

//             try {
//                 let tracks = localVideoref.current.srcObject.getTracks()
//                 tracks.forEach(track => track.stop())
//             } catch (e) { console.log(e) }

//             let blackSilence = (...args) => new MediaStream([black(...args), silence()])
//             window.localStream = blackSilence()
//             localVideoref.current.srcObject = window.localStream

//             getUserMedia()

//         })
//     }

//     let gotMessageFromServer = (fromId, message) => {
//         var signal = JSON.parse(message)

//         if (fromId !== socketIdRef.current) {
//             if (signal.sdp) {
//                 connections[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(() => {
//                     if (signal.sdp.type === 'offer') {
//                         connections[fromId].createAnswer().then((description) => {
//                             connections[fromId].setLocalDescription(description).then(() => {
//                                 socketRef.current.emit('signal', fromId, JSON.stringify({ 'sdp': connections[fromId].localDescription }))
//                             }).catch(e => console.log(e))
//                         }).catch(e => console.log(e))
//                     }
//                 }).catch(e => console.log(e))
//             }

//             if (signal.ice) {
//                 connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice)).catch(e => console.log(e))
//             }
//         }
//     }




//     let connectToSocketServer = () => {
//         socketRef.current = io.connect(server_url, { secure: false })

//         socketRef.current.on('signal', gotMessageFromServer)

//         socketRef.current.on('connect', () => {
//             socketRef.current.emit('join-call', window.location.href)
//             socketIdRef.current = socketRef.current.id

//             socketRef.current.on('chat-message', addMessage)

//             socketRef.current.on('user-left', (id) => {
//                 setVideos((videos) => videos.filter((video) => video.socketId !== id))
//             })

//             socketRef.current.on('user-joined', (id, clients) => {
//                 clients.forEach((socketListId) => {

//                     connections[socketListId] = new RTCPeerConnection(peerConfigConnections)
//                     // Wait for their ice candidate       
//                     connections[socketListId].onicecandidate = function (event) {
//                         if (event.candidate != null) {
//                             socketRef.current.emit('signal', socketListId, JSON.stringify({ 'ice': event.candidate }))
//                         }
//                     }

//                     // Wait for their video stream
//                     connections[socketListId].onaddstream = (event) => {
//                         console.log("BEFORE:", videoRef.current);
//                         console.log("FINDING ID: ", socketListId);

//                         let videoExists = videoRef.current.find(video => video.socketId === socketListId);

//                         if (videoExists) {
//                             console.log("FOUND EXISTING");

//                             // Update the stream of the existing video
//                             setVideos(videos => {
//                                 const updatedVideos = videos.map(video =>
//                                     video.socketId === socketListId ? { ...video, stream: event.stream } : video
//                                 );
//                                 videoRef.current = updatedVideos;
//                                 return updatedVideos;
//                             });
//                         } else {
//                             // Create a new video
//                             console.log("CREATING NEW");
//                             let newVideo = {
//                                 socketId: socketListId,
//                                 stream: event.stream,
//                                 autoplay: true,
//                                 playsinline: true
//                             };

//                             setVideos(videos => {
//                                 const updatedVideos = [...videos, newVideo];
//                                 videoRef.current = updatedVideos;
//                                 return updatedVideos;
//                             });
//                         }
//                     };


//                     // Add the local video stream
//                     if (window.localStream !== undefined && window.localStream !== null) {
//                         connections[socketListId].addStream(window.localStream)
//                     } else {
//                         let blackSilence = (...args) => new MediaStream([black(...args), silence()])
//                         window.localStream = blackSilence()
//                         connections[socketListId].addStream(window.localStream)
//                     }
//                 })

//                 if (id === socketIdRef.current) {
//                     for (let id2 in connections) {
//                         if (id2 === socketIdRef.current) continue

//                         try {
//                             connections[id2].addStream(window.localStream)
//                         } catch (e) { }

//                         connections[id2].createOffer().then((description) => {
//                             connections[id2].setLocalDescription(description)
//                                 .then(() => {
//                                     socketRef.current.emit('signal', id2, JSON.stringify({ 'sdp': connections[id2].localDescription }))
//                                 })
//                                 .catch(e => console.log(e))
//                         })
//                     }
//                 }
//             })
//         })
//     }

//     let silence = () => {
//         let ctx = new AudioContext()
//         let oscillator = ctx.createOscillator()
//         let dst = oscillator.connect(ctx.createMediaStreamDestination())
//         oscillator.start()
//         ctx.resume()
//         return Object.assign(dst.stream.getAudioTracks()[0], { enabled: false })
//     }
//     let black = ({ width = 640, height = 480 } = {}) => {
//         let canvas = Object.assign(document.createElement("canvas"), { width, height })
//         canvas.getContext('2d').fillRect(0, 0, width, height)
//         let stream = canvas.captureStream()
//         return Object.assign(stream.getVideoTracks()[0], { enabled: false })
//     }

//     let handleVideo = () => {
//         setVideo(!video);
//         // getUserMedia();
//     }
//     let handleAudio = () => {
//         setAudio(!audio)
//         // getUserMedia();
//     }

//     useEffect(() => {
//         if (screen !== undefined) {
//             getDislayMedia();
//         }
//     }, [screen])
//     let handleScreen = () => {
//         setScreen(!screen);
//     }

//     let handleEndCall = () => {
//         try {
//             let tracks = localVideoref.current.srcObject.getTracks()
//             tracks.forEach(track => track.stop())
//         } catch (e) { }
//         window.location.href = "/"
//     }

//     let openChat = () => {
//         setModal(true);
//         setNewMessages(0);
//     }
//     let closeChat = () => {
//         setModal(false);
//     }
//     let handleMessage = (e) => {
//         setMessage(e.target.value);
//     }

//     const addMessage = (data, sender, socketIdSender) => {
//         setMessages((prevMessages) => [
//             ...prevMessages,
//             { sender: sender, data: data }
//         ]);
//         if (socketIdSender !== socketIdRef.current) {
//             setNewMessages((prevNewMessages) => prevNewMessages + 1);
//         }
//     };



//     let sendMessage = () => {
//         console.log(socketRef.current);
//         socketRef.current.emit('chat-message', message, username)
//         setMessage("");

//         // this.setState({ message: "", sender: username })
//     }

    
//     let connect = () => {
//         setAskForUsername(false);
//         getMedia();
//     }


//     return (
//         <div>

//             {askForUsername === true ?

//                 <div>


//                     <h2>Enter into Lobby </h2>
//                     <TextField id="outlined-basic" label="Username" value={username} onChange={e => setUsername(e.target.value)} variant="outlined" />
//                     <Button variant="contained" onClick={connect}>Connect</Button>


//                     <div>
//                         <video ref={localVideoref} autoPlay muted></video>
//                     </div>

//                 </div> :


//                 <div className={styles.meetVideoContainer}>

//                     {showModal ? <div className={styles.chatRoom}>

//                         <div className={styles.chatContainer}>
//                             <h1>Chat</h1>

//                             <div className={styles.chattingDisplay}>

//                                 {messages.length !== 0 ? messages.map((item, index) => {

//                                     console.log(messages)
//                                     return (
//                                         <div style={{ marginBottom: "20px" }} key={index}>
//                                             <p style={{ fontWeight: "bold" }}>{item.sender}</p>
//                                             <p>{item.data}</p>
//                                         </div>
//                                     )
//                                 }) : <p>No Messages Yet</p>}


//                             </div>

//                             <div className={styles.chattingArea}>
//                                 <TextField value={message} onChange={(e) => setMessage(e.target.value)} id="outlined-basic" label="Enter Your chat" variant="outlined" />
//                                 <Button variant='contained' onClick={sendMessage}>Send</Button>
//                             </div>


//                         </div>
//                     </div> : <></>}


//                     <div className={styles.buttonContainers}>
//                         <IconButton onClick={handleVideo} style={{ color: "white" }}>
//                             {(video === true) ? <VideocamIcon /> : <VideocamOffIcon />}
//                         </IconButton>
//                         <IconButton onClick={handleEndCall} style={{ color: "red" }}>
//                             <CallEndIcon  />
//                         </IconButton>
//                         <IconButton onClick={handleAudio} style={{ color: "white" }}>
//                             {audio === true ? <MicIcon /> : <MicOffIcon />}
//                         </IconButton>

//                         {screenAvailable === true ?
//                             <IconButton onClick={handleScreen} style={{ color: "white" }}>
//                                 {screen === true ? <ScreenShareIcon /> : <StopScreenShareIcon />}
//                             </IconButton> : <></>}

//                         <Badge badgeContent={newMessages} max={999} color='orange'>
//                             <IconButton onClick={() => setModal(!showModal)} style={{ color: "white" }}>
//                                 <ChatIcon />                        </IconButton>
//                         </Badge>

//                     </div>


//                     <video className={styles.meetUserVideo} ref={localVideoref} autoPlay muted></video>

//                     <div className={styles.conferenceView}>
//                         {videos.map((video) => (
//                             <div key={video.socketId}>
//                                 <video

//                                     data-socket={video.socketId}
//                                     ref={ref => {
//                                         if (ref && video.stream) {
//                                             ref.srcObject = video.stream;
//                                         }
//                                     }}
//                                     autoPlay
//                                 >
//                                 </video>
//                             </div>

//                         ))}

//                     </div>

//                 </div>

//             }

//         </div>
//     )
// }




// import React, { useEffect, useRef, useState } from 'react';
// import io from "socket.io-client";
// import { Badge, Button, IconButton, TextField } from '@mui/material';
// import VideocamIcon from '@mui/icons-material/Videocam';
// import VideocamOffIcon from '@mui/icons-material/VideocamOff';
// import CallEndIcon from '@mui/icons-material/CallEnd';
// import MicIcon from '@mui/icons-material/Mic';
// import MicOffIcon from '@mui/icons-material/MicOff';
// import ScreenShareIcon from '@mui/icons-material/ScreenShare';
// import StopScreenShareIcon from '@mui/icons-material/StopScreenShare';
// import ChatIcon from '@mui/icons-material/Chat';
// import styles from "../styles/videoComponent.module.css";
// import server from '../environment';

// const peerConfig = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

// // Sets srcObject only when the stream changes, so typing doesn't make video flicker
// function VideoTile({ stream, ...props }) {
//     const ref = useRef(null);
//     useEffect(() => {
//         if (ref.current) ref.current.srcObject = stream;
//     }, [stream]);
//     return <video ref={ref} autoPlay playsInline {...props} />;
// }

// export default function VideoMeetComponent() {
//     const socketRef = useRef(null);
//     const peersRef = useRef({});      // socketId -> { pc, stream, ice }
//     const localRef = useRef(null);    // camera + mic
//     const screenRef = useRef(null);   // screen share

//     const [localStream, setLocalStream] = useState(null);
//     const [screenStream, setScreenStream] = useState(null);
//     const [ready, setReady] = useState(false);
//     const [micOn, setMicOn] = useState(true);
//     const [camOn, setCamOn] = useState(true);
//     const [videos, setVideos] = useState([]);
//     const [messages, setMessages] = useState([]);
//     const [message, setMessage] = useState("");
//     const [unread, setUnread] = useState(0);
//     const [showChat, setShowChat] = useState(false);
//     const chatOpenRef = useRef(false);
//     const [username, setUsername] = useState("");
//     const [joined, setJoined] = useState(false);

//     // Ask for camera and mic ONCE
//     useEffect(() => {
//         let cancelled = false;
//         const getMedia = async () => {
//             const options = [{ video: true, audio: true }, { audio: true }, { video: true }];
//             for (const constraints of options) {
//                 try {
//                     const stream = await navigator.mediaDevices.getUserMedia(constraints);
//                     if (cancelled) return stream.getTracks().forEach(t => t.stop());
//                     localRef.current = stream;
//                     setLocalStream(stream);
//                     break;
//                 } catch (e) { console.log(e); }
//             }
//             if (!cancelled) setReady(true);
//         };
//         getMedia();

//         return () => {
//             cancelled = true;
//             localRef.current?.getTracks().forEach(t => t.stop());
//             screenRef.current?.getTracks().forEach(t => t.stop());
//             Object.values(peersRef.current).forEach(p => p.pc.close());
//             peersRef.current = {};
//             socketRef.current?.disconnect();
//         };
//     }, []);

//     const outgoingTrack = (kind) => {
//         if (kind === "video" && screenRef.current) return screenRef.current.getVideoTracks()[0];
//         return localRef.current?.getTracks().find(t => t.kind === kind) || null;
//     };

//     const removePeer = (id) => {
//         peersRef.current[id]?.pc.close();
//         delete peersRef.current[id];
//         setVideos(list => list.filter(v => v.id !== id));
//     };

//     const createPeer = (id) => {
//         const pc = new RTCPeerConnection(peerConfig);
//         const peer = { pc, stream: new MediaStream(), ice: [] };
//         peersRef.current[id] = peer;

//         pc.onicecandidate = ({ candidate }) => {
//             if (candidate) socketRef.current.emit('signal', id, JSON.stringify({ ice: candidate }));
//         };
//         pc.ontrack = ({ track }) => {
//             peer.stream.addTrack(track);
//             setVideos(list => [...list.filter(v => v.id !== id), { id, stream: peer.stream }]);
//         };
//         return peer;
//     };

//     const sendDescription = async (id, pc, description) => {
//         await pc.setLocalDescription(description);
//         socketRef.current.emit('signal', id, JSON.stringify({ sdp: pc.localDescription }));
//     };

//     // Only the person who just joined sends offers
//     const callPeer = async (id) => {
//         const { pc } = createPeer(id);
//         for (const kind of ["audio", "video"]) {
//             const transceiver = pc.addTransceiver(kind, { direction: "sendrecv" });
//             await transceiver.sender.replaceTrack(outgoingTrack(kind));
//         }
//         await sendDescription(id, pc, await pc.createOffer());
//     };

//     const handleSignal = async (fromId, raw) => {
//         const signal = JSON.parse(raw);
//         const peer = peersRef.current[fromId] || createPeer(fromId);
//         const { pc } = peer;
//         try {
//             if (signal.sdp) {
//                 await pc.setRemoteDescription(signal.sdp);
//                 // add candidates that arrived early
//                 peer.ice.splice(0).forEach(c => pc.addIceCandidate(c).catch(console.log));

//                 if (signal.sdp.type === "offer") {
//                     for (const t of pc.getTransceivers()) {
//                         t.direction = "sendrecv";
//                         await t.sender.replaceTrack(outgoingTrack(t.receiver.track.kind));
//                     }
//                     await sendDescription(fromId, pc, await pc.createAnswer());
//                 }
//             } else if (signal.ice) {
//                 if (pc.remoteDescription) await pc.addIceCandidate(signal.ice);
//                 else peer.ice.push(signal.ice);
//             }
//         } catch (e) { console.log(e); }
//     };

//     const connect = () => {
//         setJoined(true);
//         const socket = io(server);
//         socketRef.current = socket;

//         // Register listeners once, outside 'connect', so they never duplicate
//         socket.on('signal', handleSignal);
//         socket.on('user-left', removePeer);
//         socket.on('user-joined', (id, clients) => {
//             if (id !== socket.id) return;
//             clients.filter(c => c !== socket.id)
//                 .forEach(c => callPeer(c).catch(console.log));
//         });
//         socket.on('chat-message', (data, sender, senderId) => {
//             setMessages(list => [...list, { sender, data }]);
//             if (senderId !== socket.id && !chatOpenRef.current) setUnread(n => n + 1);
//         });
//         socket.on('connect', () => {
//             Object.keys(peersRef.current).forEach(removePeer);
//             setMessages([]);
//             socket.emit('join-call', window.location.href);
//         });
//     };

//     const toggleTrack = (kind, on, setOn) => {
//         localRef.current?.getTracks()
//             .filter(t => t.kind === kind)
//             .forEach(t => { t.enabled = !on; });
//         setOn(!on);
//     };

//     // Swap the outgoing video track; no renegotiation needed
//     const updateVideoSenders = () => {
//         Object.values(peersRef.current).forEach(({ pc }) => {
//             const t = pc.getTransceivers().find(t => t.receiver.track.kind === "video");
//             t?.sender.replaceTrack(outgoingTrack("video")).catch(console.log);
//         });
//     };

//     const stopScreen = () => {
//         screenRef.current?.getTracks().forEach(t => t.stop());
//         screenRef.current = null;
//         setScreenStream(null);
//         updateVideoSenders();
//     };

//     const toggleScreen = async () => {
//         if (screenRef.current) return stopScreen();
//         try {
//             const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
//             screenRef.current = stream;
//             setScreenStream(stream);
//             stream.getVideoTracks()[0].onended = stopScreen; // browser's "Stop sharing"
//             updateVideoSenders();
//         } catch (e) { console.log(e); }
//     };

//     const toggleChat = () => {
//         chatOpenRef.current = !showChat;
//         setShowChat(!showChat);
//         setUnread(0);
//     };

//     const sendMessage = () => {
//         if (!message.trim()) return;
//         socketRef.current.emit('chat-message', message, username);
//         setMessage("");
//     };

//     const endCall = () => { window.location.href = "/"; };

//     if (!joined) {
//         return (
//             <div>
//                 <h2>Enter into Lobby</h2>
//                 <TextField label="Username" value={username} onChange={e => setUsername(e.target.value)} />
//                 <Button variant="contained" onClick={connect} disabled={!ready || !username.trim()}>Connect</Button>
//                 <div><VideoTile stream={localStream} muted /></div>
//             </div>
//         );
//     }

//     return (
//         <div className={styles.meetVideoContainer}>
//             {showChat && (
//                 <div className={styles.chatRoom}>
//                     <div className={styles.chatContainer}>
//                         <h1>Chat</h1>
//                         <div className={styles.chattingDisplay}>
//                             {messages.length === 0 && <p>No Messages Yet</p>}
//                             {messages.map((m, i) => (
//                                 <div style={{ marginBottom: 20 }} key={i}>
//                                     <p style={{ fontWeight: "bold" }}>{m.sender}</p>
//                                     <p>{m.data}</p>
//                                 </div>
//                             ))}
//                         </div>
//                         <div className={styles.chattingArea}>
//                             <TextField label="Enter Your chat" value={message}
//                                 onChange={e => setMessage(e.target.value)}
//                                 onKeyDown={e => e.key === "Enter" && sendMessage()} />
//                             <Button variant="contained" onClick={sendMessage}>Send</Button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             <div className={styles.buttonContainers}>
//                 <IconButton onClick={() => toggleTrack("video", camOn, setCamOn)} style={{ color: "white" }}>
//                     {camOn ? <VideocamIcon /> : <VideocamOffIcon />}
//                 </IconButton>
//                 <IconButton onClick={endCall} style={{ color: "red" }}><CallEndIcon /></IconButton>
//                 <IconButton onClick={() => toggleTrack("audio", micOn, setMicOn)} style={{ color: "white" }}>
//                     {micOn ? <MicIcon /> : <MicOffIcon />}
//                 </IconButton>
//                 {navigator.mediaDevices.getDisplayMedia && (
//                     <IconButton onClick={toggleScreen} style={{ color: "white" }}>
//                         {screenStream ? <StopScreenShareIcon /> : <ScreenShareIcon />}
//                     </IconButton>
//                 )}
//                 <Badge badgeContent={unread} max={999} color="warning">
//                     <IconButton onClick={toggleChat} style={{ color: "white" }}><ChatIcon /></IconButton>
//                 </Badge>
//             </div>

//             <VideoTile className={styles.meetUserVideo} stream={screenStream || localStream} muted />

//             <div className={styles.conferenceView}>
//                 {videos.map(v => <div key={v.id}><VideoTile stream={v.stream} /></div>)}
//             </div>
//         </div>
//     );
// }


// import React, { useEffect, useRef, useState } from 'react';
// import io from "socket.io-client";
// import { Badge, Button, IconButton, TextField } from '@mui/material';
// import VideocamIcon from '@mui/icons-material/Videocam';
// import VideocamOffIcon from '@mui/icons-material/VideocamOff';
// import CallEndIcon from '@mui/icons-material/CallEnd';
// import MicIcon from '@mui/icons-material/Mic';
// import MicOffIcon from '@mui/icons-material/MicOff';
// import ScreenShareIcon from '@mui/icons-material/ScreenShare';
// import StopScreenShareIcon from '@mui/icons-material/StopScreenShare';
// import ChatIcon from '@mui/icons-material/Chat';
// import styles from "../styles/videoComponent.module.css";
// import server from '../environment';

// const peerConfig = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

// // Sets srcObject only when the stream changes, so typing doesn't make video flicker
// function VideoTile({ stream, ...props }) {
//     const ref = useRef(null);
//     useEffect(() => {
//         if (ref.current) ref.current.srcObject = stream;
//     }, [stream]);
//     return <video ref={ref} autoPlay playsInline {...props} />;
// }

// export default function VideoMeetComponent() {
//     const socketRef = useRef(null);
//     const peersRef = useRef({});      // socketId -> { pc, stream, ice }
//     const localRef = useRef(null);    // camera + mic
//     const screenRef = useRef(null);   // screen share

//     const [localStream, setLocalStream] = useState(null);
//     const [screenStream, setScreenStream] = useState(null);
//     const [ready, setReady] = useState(false);
//     const [micOn, setMicOn] = useState(true);
//     const [camOn, setCamOn] = useState(true);
//     const [videos, setVideos] = useState([]);
//     const [messages, setMessages] = useState([]);
//     const [message, setMessage] = useState("");
//     const [unread, setUnread] = useState(0);
//     const [showChat, setShowChat] = useState(false);
//     const chatOpenRef = useRef(false);
//     const [username, setUsername] = useState("");
//     const chatEndRef = useRef(null);
//     const [joined, setJoined] = useState(false);

//     // Ask for camera and mic ONCE
//     useEffect(() => {
//         let cancelled = false;
//         const getMedia = async () => {
//             const options = [{ video: true, audio: true }, { audio: true }, { video: true }];
//             for (const constraints of options) {
//                 try {
//                     const stream = await navigator.mediaDevices.getUserMedia(constraints);
//                     if (cancelled) return stream.getTracks().forEach(t => t.stop());
//                     localRef.current = stream;
//                     setLocalStream(stream);
//                     break;
//                 } catch (e) { console.log(e); }
//             }
//             if (!cancelled) setReady(true);
//         };
//         getMedia();

//         return () => {
//             cancelled = true;
//             localRef.current?.getTracks().forEach(t => t.stop());
//             screenRef.current?.getTracks().forEach(t => t.stop());
//             Object.values(peersRef.current).forEach(p => p.pc.close());
//             peersRef.current = {};
//             socketRef.current?.disconnect();
//         };
//     }, []);

//     // Keep the newest message in view
//     useEffect(() => {
//         chatEndRef.current?.scrollIntoView({ block: "nearest" });
//     }, [messages, showChat]);

//     const outgoingTrack = (kind) => {
//         if (kind === "video" && screenRef.current) return screenRef.current.getVideoTracks()[0];
//         return localRef.current?.getTracks().find(t => t.kind === kind) || null;
//     };

//     const removePeer = (id) => {
//         peersRef.current[id]?.pc.close();
//         delete peersRef.current[id];
//         setVideos(list => list.filter(v => v.id !== id));
//     };

//     const createPeer = (id) => {
//         const pc = new RTCPeerConnection(peerConfig);
//         const peer = { pc, stream: new MediaStream(), ice: [] };
//         peersRef.current[id] = peer;

//         pc.onicecandidate = ({ candidate }) => {
//             if (candidate) socketRef.current.emit('signal', id, JSON.stringify({ ice: candidate }));
//         };
//         pc.ontrack = ({ track }) => {
//             peer.stream.addTrack(track);
//             setVideos(list => [...list.filter(v => v.id !== id), { id, stream: peer.stream }]);
//         };
//         return peer;
//     };

//     const sendDescription = async (id, pc, description) => {
//         await pc.setLocalDescription(description);
//         socketRef.current.emit('signal', id, JSON.stringify({ sdp: pc.localDescription }));
//     };

//     // Only the person who just joined sends offers
//     const callPeer = async (id) => {
//         const { pc } = createPeer(id);
//         for (const kind of ["audio", "video"]) {
//             const transceiver = pc.addTransceiver(kind, { direction: "sendrecv" });
//             await transceiver.sender.replaceTrack(outgoingTrack(kind));
//         }
//         await sendDescription(id, pc, await pc.createOffer());
//     };

//     const handleSignal = async (fromId, raw) => {
//         const signal = JSON.parse(raw);
//         const peer = peersRef.current[fromId] || createPeer(fromId);
//         const { pc } = peer;
//         try {
//             if (signal.sdp) {
//                 await pc.setRemoteDescription(signal.sdp);
//                 // add candidates that arrived early
//                 peer.ice.splice(0).forEach(c => pc.addIceCandidate(c).catch(console.log));

//                 if (signal.sdp.type === "offer") {
//                     for (const t of pc.getTransceivers()) {
//                         t.direction = "sendrecv";
//                         await t.sender.replaceTrack(outgoingTrack(t.receiver.track.kind));
//                     }
//                     await sendDescription(fromId, pc, await pc.createAnswer());
//                 }
//             } else if (signal.ice) {
//                 if (pc.remoteDescription) await pc.addIceCandidate(signal.ice);
//                 else peer.ice.push(signal.ice);
//             }
//         } catch (e) { console.log(e); }
//     };

//     const connect = () => {
//         setJoined(true);
//         const socket = io(server);
//         socketRef.current = socket;

//         // Register listeners once, outside 'connect', so they never duplicate
//         socket.on('signal', handleSignal);
//         socket.on('user-left', removePeer);
//         socket.on('user-joined', (id, clients) => {
//             if (id !== socket.id) return;
//             clients.filter(c => c !== socket.id)
//                 .forEach(c => callPeer(c).catch(console.log));
//         });
//         socket.on('chat-message', (data, sender, senderId) => {
//             setMessages(list => [...list, { sender, data, mine: senderId === socket.id }]);
//             if (senderId !== socket.id && !chatOpenRef.current) setUnread(n => n + 1);
//         });
//         socket.on('connect', () => {
//             Object.keys(peersRef.current).forEach(removePeer);
//             setMessages([]);
//             socket.emit('join-call', window.location.href);
//         });
//     };

//     const toggleTrack = (kind, on, setOn) => {
//         localRef.current?.getTracks()
//             .filter(t => t.kind === kind)
//             .forEach(t => { t.enabled = !on; });
//         setOn(!on);
//     };

//     // Swap the outgoing video track; no renegotiation needed
//     const updateVideoSenders = () => {
//         Object.values(peersRef.current).forEach(({ pc }) => {
//             const t = pc.getTransceivers().find(t => t.receiver.track.kind === "video");
//             t?.sender.replaceTrack(outgoingTrack("video")).catch(console.log);
//         });
//     };

//     const stopScreen = () => {
//         screenRef.current?.getTracks().forEach(t => t.stop());
//         screenRef.current = null;
//         setScreenStream(null);
//         updateVideoSenders();
//     };

//     const toggleScreen = async () => {
//         if (screenRef.current) return stopScreen();
//         try {
//             const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
//             screenRef.current = stream;
//             setScreenStream(stream);
//             stream.getVideoTracks()[0].onended = stopScreen; // browser's "Stop sharing"
//             updateVideoSenders();
//         } catch (e) { console.log(e); }
//     };

//     const toggleChat = () => {
//         chatOpenRef.current = !showChat;
//         setShowChat(!showChat);
//         setUnread(0);
//     };

//     const sendMessage = () => {
//         if (!message.trim()) return;
//         socketRef.current.emit('chat-message', message, username);
//         setMessage("");
//     };

//     const endCall = () => { window.location.href = "/"; };

//     if (!joined) {
//         return (
//             <div>
//                 <h2>Enter into Lobby</h2>
//                 <TextField label="Username" value={username} onChange={e => setUsername(e.target.value)} />
//                 <Button variant="contained" onClick={connect} disabled={!ready || !username.trim()}>Connect</Button>
//                 <div><VideoTile stream={localStream} muted /></div>
//             </div>
//         );
//     }

//     return (
//         <div className={styles.meetVideoContainer}>
//             {showChat && (
//                 <div className={styles.chatRoom} style={{ height: "90vh", overflow: "hidden" }}>
//                     <div className={styles.chatContainer}
//                         style={{ display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box" }}>
//                         <h1>Chat</h1>
//                         <div className={styles.chattingDisplay}
//                             style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
//                             {messages.length === 0 && <p>No Messages Yet</p>}
//                             {messages.map((m, i) => (
//                                 <div key={i} style={{
//                                     alignSelf: m.mine ? "flex-end" : "flex-start",
//                                     background: m.mine ? "#1976d2" : "#eee",
//                                     color: m.mine ? "white" : "black",
//                                     borderRadius: 12, padding: "6px 12px",
//                                     maxWidth: "80%", overflowWrap: "anywhere", flexShrink: 0
//                                 }}>
//                                     <strong>{m.mine ? "You" : m.sender}</strong>
//                                     <div>{m.data}</div>
//                                 </div>
//                             ))}
//                             <div ref={chatEndRef} />
//                         </div>
//                         <div className={styles.chattingArea}>
//                             <TextField label="Enter Your chat" value={message}
//                                 onChange={e => setMessage(e.target.value)}
//                                 onKeyDown={e => e.key === "Enter" && sendMessage()} />
//                             <Button variant="contained" onClick={sendMessage}>Send</Button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             <div className={styles.buttonContainers}>
//                 <IconButton onClick={() => toggleTrack("video", camOn, setCamOn)} style={{ color: "white" }}>
//                     {camOn ? <VideocamIcon /> : <VideocamOffIcon />}
//                 </IconButton>
//                 <IconButton onClick={endCall} style={{ color: "red" }}><CallEndIcon /></IconButton>
//                 <IconButton onClick={() => toggleTrack("audio", micOn, setMicOn)} style={{ color: "white" }}>
//                     {micOn ? <MicIcon /> : <MicOffIcon />}
//                 </IconButton>
//                 {navigator.mediaDevices.getDisplayMedia && (
//                     <IconButton onClick={toggleScreen} style={{ color: "white" }}>
//                         {screenStream ? <StopScreenShareIcon /> : <ScreenShareIcon />}
//                     </IconButton>
//                 )}
//                 <Badge badgeContent={unread} max={999} color="warning">
//                     <IconButton onClick={toggleChat} style={{ color: "white" }}><ChatIcon /></IconButton>
//                 </Badge>
//             </div>

//             <VideoTile className={styles.meetUserVideo} stream={screenStream || localStream} muted />

//             <div className={styles.conferenceView}>
//                 {videos.map(v => <div key={v.id}><VideoTile stream={v.stream} /></div>)}
//             </div>
//         </div>
//     );
// }



import React, { useEffect, useRef, useState } from 'react';
import io from "socket.io-client";
import { Badge, Button, IconButton, TextField } from '@mui/material';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';
import CallEndIcon from '@mui/icons-material/CallEnd';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import ScreenShareIcon from '@mui/icons-material/ScreenShare';
import StopScreenShareIcon from '@mui/icons-material/StopScreenShare';
import ChatIcon from '@mui/icons-material/Chat';
import styles from "../styles/videoComponent.module.css";
import server from '../environment';

const peerConfig = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

// Sets srcObject only when the stream changes, so typing doesn't make video flicker
function VideoTile({ stream, ...props }) {
    const ref = useRef(null);
    useEffect(() => {
        if (ref.current) ref.current.srcObject = stream;
    }, [stream]);
    return <video ref={ref} autoPlay playsInline {...props} />;
}

export default function VideoMeetComponent() {
    const socketRef = useRef(null);
    const peersRef = useRef({});      // socketId -> { pc, stream, ice }
    const localRef = useRef(null);    // camera + mic
    const screenRef = useRef(null);   // screen share

    const [localStream, setLocalStream] = useState(null);
    const [screenStream, setScreenStream] = useState(null);
    const [ready, setReady] = useState(false);
    const [micOn, setMicOn] = useState(true);
    const [camOn, setCamOn] = useState(true);
    const [videos, setVideos] = useState([]);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [unread, setUnread] = useState(0);
    const [showChat, setShowChat] = useState(false);
    const chatOpenRef = useRef(false);
    const [username, setUsername] = useState("");
    const chatEndRef = useRef(null);
    const [joined, setJoined] = useState(false);

    // Ask for camera and mic ONCE
    useEffect(() => {
        let cancelled = false;
        const getMedia = async () => {
            const options = [{ video: true, audio: true }, { audio: true }, { video: true }];
            for (const constraints of options) {
                try {
                    const stream = await navigator.mediaDevices.getUserMedia(constraints);
                    if (cancelled) return stream.getTracks().forEach(t => t.stop());
                    localRef.current = stream;
                    setLocalStream(stream);
                    break;
                } catch (e) { console.log(e); }
            }
            if (!cancelled) setReady(true);
        };
        getMedia();

        return () => {
            cancelled = true;
            localRef.current?.getTracks().forEach(t => t.stop());
            screenRef.current?.getTracks().forEach(t => t.stop());
            Object.values(peersRef.current).forEach(p => p.pc.close());
            peersRef.current = {};
            socketRef.current?.disconnect();
        };
    }, []);

    // Keep the newest message in view
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ block: "nearest" });
    }, [messages, showChat]);

    const outgoingTrack = (kind) => {
        if (kind === "video" && screenRef.current) return screenRef.current.getVideoTracks()[0];
        return localRef.current?.getTracks().find(t => t.kind === kind) || null;
    };

    const removePeer = (id) => {
        peersRef.current[id]?.pc.close();
        delete peersRef.current[id];
        setVideos(list => list.filter(v => v.id !== id));
    };

    const createPeer = (id) => {
        const pc = new RTCPeerConnection(peerConfig);
        const peer = { pc, stream: new MediaStream(), ice: [] };
        peersRef.current[id] = peer;

        pc.onicecandidate = ({ candidate }) => {
            if (candidate) socketRef.current.emit('signal', id, JSON.stringify({ ice: candidate }));
        };
        pc.ontrack = ({ track }) => {
            peer.stream.addTrack(track);
            setVideos(list => [...list.filter(v => v.id !== id), { id, stream: peer.stream }]);
        };
        return peer;
    };

    const sendDescription = async (id, pc, description) => {
        await pc.setLocalDescription(description);
        socketRef.current.emit('signal', id, JSON.stringify({ sdp: pc.localDescription }));
    };

    // Only the person who just joined sends offers
    const callPeer = async (id) => {
        const { pc } = createPeer(id);
        for (const kind of ["audio", "video"]) {
            const transceiver = pc.addTransceiver(kind, { direction: "sendrecv" });
            await transceiver.sender.replaceTrack(outgoingTrack(kind));
        }
        await sendDescription(id, pc, await pc.createOffer());
    };

    const handleSignal = async (fromId, raw) => {
        const signal = JSON.parse(raw);
        const peer = peersRef.current[fromId] || createPeer(fromId);
        const { pc } = peer;
        try {
            if (signal.sdp) {
                await pc.setRemoteDescription(signal.sdp);
                // add candidates that arrived early
                peer.ice.splice(0).forEach(c => pc.addIceCandidate(c).catch(console.log));

                if (signal.sdp.type === "offer") {
                    for (const t of pc.getTransceivers()) {
                        t.direction = "sendrecv";
                        await t.sender.replaceTrack(outgoingTrack(t.receiver.track.kind));
                    }
                    await sendDescription(fromId, pc, await pc.createAnswer());
                }
            } else if (signal.ice) {
                if (pc.remoteDescription) await pc.addIceCandidate(signal.ice);
                else peer.ice.push(signal.ice);
            }
        } catch (e) { console.log(e); }
    };

    const connect = () => {
        setJoined(true);
        const socket = io(server);
        socketRef.current = socket;

        // Register listeners once, outside 'connect', so they never duplicate
        socket.on('signal', handleSignal);
        socket.on('user-left', removePeer);
        socket.on('user-joined', (id, clients) => {
            if (id !== socket.id) return;
            clients.filter(c => c !== socket.id)
                .forEach(c => callPeer(c).catch(console.log));
        });
        socket.on('chat-message', (data, sender, senderId) => {
            setMessages(list => [...list, { sender, data, mine: senderId === socket.id }]);
            if (senderId !== socket.id && !chatOpenRef.current) setUnread(n => n + 1);
        });
        socket.on('connect', () => {
            Object.keys(peersRef.current).forEach(removePeer);
            setMessages([]);
            socket.emit('join-call', window.location.href);
        });
    };

    const toggleTrack = (kind, on, setOn) => {
        localRef.current?.getTracks()
            .filter(t => t.kind === kind)
            .forEach(t => { t.enabled = !on; });
        setOn(!on);
    };

    // Swap the outgoing video track; no renegotiation needed
    const updateVideoSenders = () => {
        Object.values(peersRef.current).forEach(({ pc }) => {
            const t = pc.getTransceivers().find(t => t.receiver.track.kind === "video");
            t?.sender.replaceTrack(outgoingTrack("video")).catch(console.log);
        });
    };

    const stopScreen = () => {
        screenRef.current?.getTracks().forEach(t => t.stop());
        screenRef.current = null;
        setScreenStream(null);
        updateVideoSenders();
    };

    const toggleScreen = async () => {
        if (screenRef.current) return stopScreen();
        try {
            const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
            screenRef.current = stream;
            setScreenStream(stream);
            stream.getVideoTracks()[0].onended = stopScreen; // browser's "Stop sharing"
            updateVideoSenders();
        } catch (e) { console.log(e); }
    };

    const toggleChat = () => {
        chatOpenRef.current = !showChat;
        setShowChat(!showChat);
        setUnread(0);
    };

    const sendMessage = () => {
        if (!message.trim()) return;
        socketRef.current.emit('chat-message', message, username);
        setMessage("");
    };

    const endCall = () => { window.location.href = "/"; };

    if (!joined) {
        return (
            <div>
                <h2>Enter into Lobby</h2>
                <TextField label="Username" value={username} onChange={e => setUsername(e.target.value)} />
                <Button variant="contained" onClick={connect} disabled={!ready || !username.trim()}>Connect</Button>
                <div><VideoTile stream={localStream} muted /></div>
            </div>
        );
    }

    return (
        <div className={styles.meetVideoContainer}>
            {showChat && (
                <div className={styles.chatRoom} style={{ height: "90vh", overflow: "hidden" }}>
                    <div className={styles.chatContainer}
                        style={{ display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box" }}>
                        <h1>Chat</h1>
                        <div className={styles.chattingDisplay}
                            style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
                            {messages.length === 0 && <p>No Messages Yet</p>}
                            {messages.map((m, i) => (
                                <div key={i} style={{
                                    alignSelf: m.mine ? "flex-end" : "flex-start",
                                    background: m.mine ? "#1976d2" : "#eee",
                                    color: m.mine ? "white" : "black",
                                    borderRadius: 12, padding: "6px 12px",
                                    maxWidth: "80%", overflowWrap: "anywhere", flexShrink: 0
                                }}>
                                    <strong>{m.mine ? "You" : m.sender}</strong>
                                    <div>{m.data}</div>
                                </div>
                            ))}
                            <div ref={chatEndRef} />
                        </div>
                        <div className={styles.chattingArea}
                            style={{ position: "static", flexShrink: 0, display: "flex", gap: 8, paddingTop: 8 }}>
                            <TextField label="Enter Your chat" value={message}
                                onChange={e => setMessage(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && sendMessage()} />
                            <Button variant="contained" onClick={sendMessage}>Send</Button>
                        </div>
                    </div>
                </div>
            )}

            <div className={styles.buttonContainers}>
                <IconButton onClick={() => toggleTrack("video", camOn, setCamOn)} style={{ color: "white" }}>
                    {camOn ? <VideocamIcon /> : <VideocamOffIcon />}
                </IconButton>
                <IconButton onClick={endCall} style={{ color: "red" }}><CallEndIcon /></IconButton>
                <IconButton onClick={() => toggleTrack("audio", micOn, setMicOn)} style={{ color: "white" }}>
                    {micOn ? <MicIcon /> : <MicOffIcon />}
                </IconButton>
                {navigator.mediaDevices.getDisplayMedia && (
                    <IconButton onClick={toggleScreen} style={{ color: "white" }}>
                        {screenStream ? <StopScreenShareIcon /> : <ScreenShareIcon />}
                    </IconButton>
                )}
                <Badge badgeContent={unread} max={999} color="warning">
                    <IconButton onClick={toggleChat} style={{ color: "white" }}><ChatIcon /></IconButton>
                </Badge>
            </div>

            <VideoTile className={styles.meetUserVideo} stream={screenStream || localStream} muted />

            <div className={styles.conferenceView}>
                {videos.map(v => <div key={v.id}><VideoTile stream={v.stream} /></div>)}
            </div>
        </div>
    );
}