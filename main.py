"""Macro variables for MkDocs pages."""

from pathlib import Path


def define_env(env):
    posts_dir = Path(env.project_dir) / "docs" / "blog" / "posts"
    env.variables["blog_post_count"] = len(list(posts_dir.glob("*.md")))
