// gsap.to('#box1', {
//     x:1080,
//     duration:2,
//     delay:1.4,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",
//     scale:0.5
// })

// gsap.from('#box2', {
//     x:1080,
//     duration:2,
//     delay:1.4
// })

// gsap.from("h1", {
//     // color:"red",
//     opacity:0,
//     duration:2,
//     delay:1,
//     x:100,
//     y:20,
//     stagger:-1
// })

// gsap.to('#box', {
//     x:1080,
//     duration:2,
//     delay:1.4,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",
//     scale:0.5,
//     repeat:-1,
//     yoyo:true
// })


// if there is multiple dive and  you have tio animate all in proper asyn... so insteasd of giveing accurent tume you can you this 

// var tl = gsap.timeline()

// tl.to("#box1", {
//     x:1080,
//     duration:2,
//     delay:1.4,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",
//     scale:0.5,
//     repeat:-1,
//     yoyo:true
// })

// tl.to("#box2", {
//     x:1080,
//     duration:2,
//     delay:1.4,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",
//     scale:0.5,
//     repeat:-1,
//     yoyo:true
// })

var tl = gsap.timeline()

tl.from("h2", {
    y:-20,
    opacity:0,
    duration:1,
    delay:0.2
})

tl.from("h4", {
    y:-20,
    opacity:0,
    duration:0.4,
    stagger:1
})

tl.from("h1", {
    y:20,
    opacity:0,
    duration:0.4,
    scale:0.2
})