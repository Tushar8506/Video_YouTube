import React, { useState } from 'react'
import './PlayVideo.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'
import { API_KEY, value_convertor } from '../../data'
import { useEffect } from 'react'
import moment from 'moment'
import { data, useParams } from 'react-router-dom'
const PlayVideo = () => {

  const{VideoId} = useParams()

const[apidata,setApidata]=useState(null)
const[channeldata,setChanneldata] = useState(null)
const[commentdata,setCommentdata]= useState([])

const FetchApiData = async()=>{
    const VideoData = ` https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${VideoId}&key=${API_KEY}`
    await fetch(VideoData).then(res=>res.json()).then(data=>setApidata(data.items[0]))
}


const fetchChannelData= async()=>{
    const channeldata_url= `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apidata.snippet.channelId}&key=${API_KEY}
`
await fetch(channeldata_url).then(res=>res.json()).then(data=>setChanneldata(data.items[0]))


//fetch comment data
const comment_url = ` https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${VideoId}&key=${API_KEY}`
await fetch(comment_url).then(res=>res.json()).then(data=>setCommentdata(data.items))
}


useEffect(()=>{
    FetchApiData()
},[VideoId])

useEffect(()=>{
    fetchChannelData()
},[apidata])

  return (
    <div className='play-video'>
      <iframe  src={`https://www.youtube.com/embed/${VideoId}?autoplay=1`}  frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      <h3>{apidata?apidata.snippet.title:"Title here"}</h3>
      <div className="play-video-info">
        <p>{apidata?value_convertor(apidata.statistics.viewCount):"1M"} view &bull; {apidata?moment(apidata.snippet.publishedAt).fromNow():"1 day ago"}</p>
        <div>
            <span><img src={like} alt="" />{apidata?value_convertor(apidata.statistics.likeCount):"152"}</span>
            <span><img src={dislike} alt="" /></span>
            <span><img src={share} alt="" />Share</span>
            <span><img src={save} alt="" />Save</span>
        </div>
      </div>
      <hr />
      <div className="publisher">
        <img src={channeldata?channeldata.snippet.thumbnails.default.url:""} alt="" />
        <div>
            <p>{apidata?apidata.snippet.channelTitle:'Channel title'}</p>
            <span>{channeldata?value_convertor(channeldata.statistics.subscriberCount):""} Subscriber</span>
        </div>
        <button>Subscribe</button>
      </div>
      <div className="vid-description">
        <p>{apidata?apidata.snippet.description.slice(0,250):"description"}</p>
        <hr />
        <h4>{apidata?value_convertor(apidata.statistics.commentCount):"130"} Comments</h4>

        {commentdata.map((item,index)=>{
            return(
<div key={index} className="comments">
            <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
            <div>
                <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>1 day ago</span></h3>
                <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                <div className="comment-action">
                    <img src={like} alt="" />
                    <span>{value_convertor(item.snippet.topLevelComment.snippet.likeCount)}</span>
                    <img src={dislike} alt="" />
                </div>
            </div>
        </div>
            )
        })}
        
      </div>
    </div>
  )
}

export default PlayVideo
