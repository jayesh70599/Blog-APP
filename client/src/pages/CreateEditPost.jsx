import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { showToast } from "../components/Toast";

const initialErrors = { title: "", imageURL: "", content: "" };

const CreateEditPost = () => {
  const { id } = useParams(); // if present => edit
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({ title: "", imageURL: "", content: "" });
  const [errors, setErrors] = useState(initialErrors);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const fetchPost = async () => {
        try {
          setLoading(true);
          const { data } = await api.get(`/posts/${id}`);
          const { title, imageURL, content } = data.details;
          setForm({ title, imageURL: imageURL || "", content });
        } catch (err) {
          showToast(err.response?.data?.message || "Failed to load post", "error");
        } finally {
          setLoading(false);
        }
      };
      fetchPost();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors(initialErrors);
    try {
      setLoading(true);
      let res;
      if (isEdit) {
        res = await api.put(`/posts/${id}`, form);
      } else {
        res = await api.post("/posts", form);
      }
      showToast(res.data.message || "Saved");
      navigate(`/posts/${res.data.details._id}`);
    } catch (err) {
      const res = err.response?.data;
      if (res?.details && typeof res.details === "object") {
        setErrors((prev) => ({ ...prev, ...res.details }));
      }
      showToast(res?.message || "Failed to save post", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>{isEdit ? "Edit Post" : "Create Post"}</h1>
      <form className="post-form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
          />
          {errors.title && <span className="error">{errors.title}</span>}
        </label>

        <label>
          Image URL (optional)
          <input
            name="imageURL"
            value={form.imageURL}
            onChange={handleChange}
          />
          {errors.imageURL && <span className="error">{errors.imageURL}</span>}
        </label>

        <label>
          Content
          <textarea
            name="content"
            rows="8"
            value={form.content}
            onChange={handleChange}
          />
          {errors.content && <span className="error">{errors.content}</span>}
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : isEdit ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};

export default CreateEditPost;
