const Post = require("../models/posts");
const UserRepository = require("../models/UserRepository");

// GET /api/posts/feed?page=1&limit=10
exports.getFeed = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find()
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Post.countDocuments();

    return res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Erro ao buscar feed:", error);
    return res
      .status(500)
      .json({ success: false, message: "Erro interno do servidor" });
  }
};

// POST /api/posts
exports.createPost = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await UserRepository.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "Usuário não encontrado" });
    }

    const { content_type, text_content, media_url } = req.body;

    if (content_type === "image" && !media_url) {
      return res.status(400).json({
        success: false,
        message: "media_url é obrigatório para posts de imagem",
      });
    }

    if (!text_content && !media_url) {
      return res
        .status(400)
        .json({ success: false, message: "Post precisa ter texto ou imagem" });
    }

    const post = await Post.create({
      author_id: userId,
      author_name: user.display_name,
      content_type: content_type || "text",
      text_content,
      media_url,
    });

    return res.status(201).json({ success: true, data: post });
  } catch (error) {
    console.error("Erro ao criar post:", error);
    return res
      .status(500)
      .json({ success: false, message: "Erro interno do servidor" });
  }
};

// POST /api/posts/:id/like
exports.likePost = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const post = await Post.findById(id);
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post não encontrado" });
    }

    const jaCurtiu = post.liked_by.map(String).includes(String(userId));

    if (jaCurtiu) {
      post.liked_by.pull(userId);
      post.stats.likes -= 1;
    } else {
      post.liked_by.push(userId);
      post.stats.likes += 1;
    }

    await post.save();

    return res.status(200).json({
      success: true,
      liked: !jaCurtiu,
      total_likes: post.stats.likes,
    });
  } catch (error) {
    console.error("Erro ao curtir post:", error);
    return res
      .status(500)
      .json({ success: false, message: "Erro interno do servidor" });
  }
};

// POST /api/posts/:id/comment
exports.commentPost = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    const { text } = req.body;

    if (!text) {
      return res
        .status(400)
        .json({ success: false, message: "text é obrigatório" });
    }

    const user = await UserRepository.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "Usuário não encontrado" });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post não encontrado" });
    }

    post.comments_list.push({
      author_id: userId,
      author_name: user.display_name,
      text,
    });
    post.stats.comments += 1;
    await post.save();

    return res.status(201).json({
      success: true,
      data: post.comments_list[post.comments_list.length - 1],
      total_comments: post.stats.comments,
    });
  } catch (error) {
    console.error("Erro ao comentar post:", error);
    return res
      .status(500)
      .json({ success: false, message: "Erro interno do servidor" });
  }
};
