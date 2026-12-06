import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, Plus, Pencil, Trash2, X, Image as ImageIcon, Video, ArrowLeft } from 'lucide-react';
import { blogApi } from './services/blogApi';
import { formatDate, getWordCount } from './utils/formatters';

const emptyForm = { title: '', author: '', category: 'Personal', content: '', mediaType: 'none', mediaUrl: '' };


function SafeImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [src]);
  if (failed) return <div className={`${className || ''} media-fallback`} role="status">
    <ImageIcon size={22}/>
    <span>Image could not be loaded.</span>
    <small>Check that this is a public, direct image URL.</small>
  </div>;
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

function BlogForm({ blog, onClose, onSave, saving }) {
  const [form, setForm] = useState(blog ? { ...emptyForm, ...blog } : emptyForm);
  const [formError, setFormError] = useState('');
  const words = getWordCount(form.content);
  const set = (key, value) => setForm(current => ({ ...current, [key]: value }));
  async function submit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.author.trim() || !form.content.trim()) return setFormError('Please complete the title, author and content.');
    if (words > 1000) return setFormError('The post must be 1,000 words or fewer.');
    if (form.mediaType !== 'none' && form.mediaUrl.trim()) {
      try { const url = new URL(form.mediaUrl); if (!['http:', 'https:'].includes(url.protocol)) throw new Error(); }
      catch { return setFormError('Enter a valid URL beginning with https://'); }
    }
    await onSave({ ...form, title: form.title.trim(), author: form.author.trim(), content: form.content.trim(), mediaUrl: form.mediaType === 'none' ? '' : form.mediaUrl.trim() });
  }
  return <div className="overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="form-panel" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="panel-head"><div><p className="kicker">BLOG EDITOR</p><h2 id="form-title">{blog ? 'Edit post' : 'Write a post'}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X /></button></div>
      <form onSubmit={submit}>
        <label>Title<input autoFocus maxLength={140} value={form.title} onChange={e => set('title', e.target.value)} placeholder="Give your post a title" /></label>
        <div className="two-fields"><label>Author<input maxLength={60} value={form.author} onChange={e => set('author', e.target.value)} placeholder="Your name" /></label><label>Category<select value={form.category} onChange={e => set('category', e.target.value)}>{['Personal','Lifestyle','Travel','Technology','Food','Culture','Creative','Other'].map(c => <option key={c}>{c}</option>)}</select></label></div>
        <label>Content<textarea rows="10" value={form.content} onChange={e => set('content', e.target.value)} placeholder="Write your blog post here…" /></label>
        <div className={`word-count ${words > 1000 ? 'too-many' : ''}`}>{words} / 1,000 words</div>
        <fieldset><legend>Media (optional)</legend><div className="media-options"><label><input type="radio" name="media" checked={form.mediaType === 'none'} onChange={() => set('mediaType','none')} /> No media</label><label><input type="radio" name="media" checked={form.mediaType === 'image'} onChange={() => set('mediaType','image')} /> <ImageIcon size={15}/> Image</label><label><input type="radio" name="media" checked={form.mediaType === 'video'} onChange={() => set('mediaType','video')} /> <Video size={15}/> Video</label></div>{form.mediaType !== 'none' && <><input className="media-url" type="url" value={form.mediaUrl} onChange={e => set('mediaUrl',e.target.value)} placeholder={form.mediaType === 'image' ? 'Paste a direct image URL (jpg, png, webp)' : 'Paste a direct video URL'} />{form.mediaType === 'image' && form.mediaUrl.trim() && <div className="media-preview"><p className="preview-label">IMAGE PREVIEW</p><SafeImage src={form.mediaUrl.trim()} alt="Preview of your blog image" className="preview-image"/></div>}<p className="field-hint">{form.mediaType === 'image' ? 'Use the image address itself, not a Google Drive, Pinterest or social-media sharing page.' : 'Use a public direct video file URL, such as an MP4.'}</p></>}</fieldset>
        {formError && <p className="form-error" role="alert">{formError}</p>}
        <div className="form-actions"><button type="button" className="plain-btn" onClick={onClose}>Cancel</button><button className="solid-btn" type="submit" disabled={saving || words > 1000}>{saving ? 'Saving…' : blog ? 'Save changes' : 'Publish post'}</button></div>
      </form>
    </section>
  </div>;
}

function Post({ blog, onOpen, onEdit, onDelete }) {
  return <article className="post">
    {blog.mediaType === 'image' && blog.mediaUrl && <SafeImage className="post-image" src={blog.mediaUrl} alt={blog.title} />}
    {blog.mediaType === 'video' && blog.mediaUrl && <video className="post-image" src={blog.mediaUrl} controls preload="metadata" />}
    <div className="post-content"><div className="post-meta"><span>{blog.category || 'General'}</span><time>{formatDate(blog.createdAt)}</time></div>
      <button className="post-title" onClick={() => onOpen(blog)}>{blog.title}</button>
      <p className="post-excerpt">{blog.content}</p>
      <div className="post-bottom"><span>By {blog.author}</span><div><button onClick={() => onOpen(blog)} className="read-link">Read post</button><button onClick={() => onEdit(blog)} className="small-action" aria-label="Edit post" title="Edit post"><Pencil size={15}/></button><button onClick={() => onDelete(blog)} className="small-action delete-action" aria-label="Delete post" title="Delete post"><Trash2 size={15}/></button></div></div>
    </div>
  </article>;
}

function Reader({ blog, onClose, onEdit }) {
  if (!blog) return null;
  return <div className="overlay reader-overlay" onClick={e => e.target === e.currentTarget && onClose()}><article className="reader" role="dialog" aria-modal="true">
    <div className="reader-top"><button className="back-link" onClick={onClose}><ArrowLeft size={16}/> Back to posts</button><div><button className="small-action" onClick={() => onEdit(blog)} aria-label="Edit post"><Pencil size={16}/></button><button className="icon-btn" onClick={onClose} aria-label="Close"><X/></button></div></div>
    <p className="kicker">{blog.category || 'General'} · {formatDate(blog.createdAt)}</p><h1>{blog.title}</h1><p className="reader-author">Written by {blog.author}</p>
    {blog.mediaType === 'image' && blog.mediaUrl && <SafeImage className="reader-media" src={blog.mediaUrl} alt={blog.title}/>} {blog.mediaType === 'video' && blog.mediaUrl && <video className="reader-media" src={blog.mediaUrl} controls/>}
    <div className="reader-text">{blog.content.split('\n').filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</div>
  </article></div>;
}

export default function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [reading, setReading] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => { setLoading(true); setError(''); try { setBlogs(await blogApi.getAll()); } catch { setError('Could not load posts. Check that JSON Server is running on port 3001.'); } finally { setLoading(false); } }, []);
  useEffect(() => { load(); }, [load]);
  const visibleBlogs = useMemo(() => { const q = query.trim().toLowerCase(); return [...blogs].filter(b => `${b.title} ${b.content} ${b.author} ${b.category}`.toLowerCase().includes(q)).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)); }, [blogs, query]);

  function create() { setEditing(null); setFormOpen(true); }
  function edit(blog) { setReading(null); setEditing(blog); setFormOpen(true); }
  async function save(form) {
    setSaving(true); setNotice('');
    try {
      if (editing) { const updated = await blogApi.update(editing.id, { ...editing, ...form }); setBlogs(items => items.map(b => b.id === updated.id ? updated : b)); }
      else { const created = await blogApi.create({ ...form, id: crypto.randomUUID(), createdAt: new Date().toISOString() }); setBlogs(items => [created, ...items]); }
      setFormOpen(false); setEditing(null);
    } catch { setNotice('The post could not be saved. Please try again.'); }
    finally { setSaving(false); }
  }
  async function remove(blog) {
    if (!window.confirm(`Delete “${blog.title}”?`)) return;
    try { await blogApi.remove(blog.id); setBlogs(items => items.filter(b => b.id !== blog.id)); if (reading?.id === blog.id) setReading(null); }
    catch { setNotice('The post could not be deleted. Please try again.'); }
  }

  return <main className="site-shell">
    <header className="site-header"><a className="wordmark" href="#top">fieldnotes<span>.</span></a><span className="header-caption">A place for things worth writing down.</span><button className="solid-btn new-post" onClick={create}><Plus size={17}/> New post</button></header>
    <section className="intro" id="top"><div><p className="kicker">THE BLOG</p><h1>Ideas, stories<br/>and <em>everything between.</em></h1><p className="intro-copy">A collection of thoughts, experiences and discoveries.</p></div><div className="intro-mark" aria-hidden="true">f.</div></section>
    <section className="posts-section"><div className="section-bar"><div><p className="kicker">LATEST WRITING</p><h2>All posts <span>({blogs.length})</span></h2></div><label className="search-field"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search posts" aria-label="Search posts"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15}/></button>}</label></div>
      {notice && <p className="notice" role="alert">{notice}</p>}
      {loading ? <div className="state"><span className="loader"/>Loading posts…</div> : error ? <div className="state error-state"><p>{error}</p><button className="plain-btn" onClick={load}>Try again</button></div> : visibleBlogs.length === 0 ? <div className="empty-state"><h3>{blogs.length === 0 ? 'Nothing here yet.' : 'No matching posts.'}</h3><p>{blogs.length === 0 ? 'Your first post will appear here.' : 'Try a different search term.'}</p>{blogs.length === 0 && <button className="solid-btn" onClick={create}><Plus size={16}/> Write the first post</button>}</div> : <div className="post-list">{visibleBlogs.map(blog => <Post key={blog.id} blog={blog} onOpen={setReading} onEdit={edit} onDelete={remove}/>)}</div>}
    </section>
    <footer className="site-footer"><span>fieldnotes.</span><span>Made for words that matter.</span></footer>
    {formOpen && <BlogForm key={editing?.id || 'new'} blog={editing} onClose={() => {setFormOpen(false);setEditing(null);}} onSave={save} saving={saving}/>}
    <Reader blog={reading} onClose={() => setReading(null)} onEdit={edit}/>
  </main>;
}
