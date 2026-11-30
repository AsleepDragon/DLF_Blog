import ProfileCard from './ProfileCard';
import './about.css';

export default function About() {
  return (
    <div className="about-layout">
      <div className="about-profile">
        <ProfileCard
          className="about-card"
          avatarUrl="./assets/du-longfei-shoulders.png"
          iconUrl="./assets/profile-iconpattern.png"
          name="杜龙飞"
          title="软件工程师"
          handle="Du_Longfei"
          status="在线"
          statusColor="#22c55e"
          contactText="联系我"
          theme="dark"
          backdropColor="#ffffff"
          tiltStrength={25}
          holo={1}
          parallax={11}
          enableTilt
          enableMobileTilt
          radius={28}
          intro={false}
        />
      </div>
      <div className="about-content" aria-hidden="true" />
    </div>
  );
}
