'use client';
import  { useState, FormEvent } from 'react';
import Swal from 'sweetalert2';
import { supabase } from '@/src/supabaseClient';

interface BlogCommentFormProps {
  blogId: string;
  lang: string;
}

export default function BlogCommentForm({ blogId, lang }: BlogCommentFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isAz = lang === 'az';

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !comment.trim()) {
      await Swal.fire({
        icon: 'warning',
        title: isAz ? 'Diqqət!' : 'Warning!',
        text: isAz
          ? 'Zəhmət olmasa bütün xanaları doldurun.'
          : 'Please fill in all fields.',
        confirmButtonColor: 'rgb(251, 91, 50)',
        scrollbarPadding: false,
      });
      return;
    }

    try {
      setSubmitting(true);

      const { error } = await supabase.from('comments').insert([
        {
          blog_id: blogId,
          name: name.trim(),
          email: email.trim(),
          comment: comment.trim(),
          lang,
        },
      ]);

      if (error) {
        throw error;
      }

      await Swal.fire({
        icon: 'success',
        title: isAz ? 'Göndərildi!' : 'Sent!',
        text: isAz
          ? 'Şərhiniz uğurla əlavə olundu.'
          : 'Your comment has been submitted.',
        confirmButtonColor: 'rgb(251, 91, 50)',
        scrollbarPadding: false,
      });

      setName('');
      setEmail('');
      setComment('');
    } catch (err: any) {
      console.error('Comment submit error:', err);
      await Swal.fire({
        icon: 'error',
        title: isAz ? 'Xəta!' : 'Error!',
        text:
          err?.message ||
          (isAz
            ? 'Şərh göndərilərkən xəta baş verdi.'
            : 'Failed to post comment. Please try again.'),
        confirmButtonColor: 'rgb(251, 91, 50)',
        scrollbarPadding: false,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="comment-name">
          {isAz ? 'Ad' : 'Name'} <span>*</span>
        </label>
        <input
          id="comment-name"
          type="text"
          placeholder={isAz ? 'Adınızı daxil edin' : 'Enter your name'}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="comment-email">
          {isAz ? 'E-poçt' : 'Email'} <span>*</span>
        </label>
        <input
          id="comment-email"
          type="email"
          placeholder={isAz ? 'E-poçt ünvanınızı daxil edin' : 'Enter your email'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="comment-text">
          {isAz ? 'Şərh' : 'Comment'} <span>*</span>
        </label>
        <textarea
          id="comment-text"
          placeholder={isAz ? 'Şərhinizi yazın...' : 'Your comment'}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
      </div>

      <button type="submit" disabled={submitting}>
        {submitting
          ? isAz
            ? 'Göndərilir...'
            : 'Posting...'
          : isAz
          ? 'Şərh göndər'
          : 'Post a comment'}
      </button>
    </form>
  );
}