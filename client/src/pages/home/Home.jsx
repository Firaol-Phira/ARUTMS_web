import React from "react";
import Banner from "../../components/banner/Banner";
import Des from "../../components/Des/Des";
import Message from "../../components/message/Message";
import Call from "../../components/call/Call";
function Home() {
  return (
    <div>
      <Banner />
      <Message />
      <Des />
      <Call/>
     
    </div>
  );
}

export default Home;
