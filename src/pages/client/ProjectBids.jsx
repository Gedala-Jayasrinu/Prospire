import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../../axiosInstance";

const ProjectBids = () => {
  const { projectId } = useParams();
  const [bids, setBids] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axiosInstance
      .get(`/client/projects/${projectId}/bids`)
      .then((res) => setBids(res.data))
      .catch((err) =>
        setMessage(err.response?.data?.message || "Failed to load bids")
      );
  }, [projectId]);

  const acceptBid = async (bidId) => {
    try {
      const res = await axiosInstance.post(
        `/client/projects/${projectId}/bids/${bidId}/accept`
      );
      setMessage(`Accepted bid from ${res.data.freelancerEmail}`);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to accept bid");
    }
  };

  return (
    <div>
      <h2>Project Bids</h2>
      {message && <p>{message}</p>}
      <ul>
        {bids.map((b) => (
          <li key={b.id}>
            {b.freelancerEmail} bid {b.amount} - "{b.message}"{" "}
            {b.accepted ? (
              <strong>(Accepted)</strong>
            ) : (
              <button onClick={() => acceptBid(b.id)}>Accept</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectBids;
